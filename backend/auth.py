"""
BattleOS — auth router.

Endpoints (mounted at /api/auth):
    POST /api/auth/login   body: {event_code, username, password}
                           ->   {token, user: {id, username, role,
                                               event: {id, name, code}}}
    GET  /api/auth/me      header: Authorization: Bearer <token>
                           ->   {id, username, role, event: {...}}

Storage: Supabase Postgres (service-role key, server-side only).
Hashing: bcrypt (cost factor 12 — matches the seeded $2a$12$ hashes).
Tokens:  JWT (HS256), 12 h expiry, returned to the client; the client
         stores the token in localStorage.
"""

from __future__ import annotations

import os
from datetime import datetime, timedelta, timezone
from typing import Optional

import bcrypt
import jwt
from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, Field
from supabase import create_client, Client

# --- Supabase service-role client (do NOT expose to the browser) ------------

def _supabase() -> Client:
    url = os.environ["SUPABASE_URL"]
    key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    return create_client(url, key)


# --- JWT helpers -------------------------------------------------------------

JWT_ALG = "HS256"
TOKEN_TTL = timedelta(hours=12)


def _jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


def _create_token(user_id: str, role: str, event_id: str) -> str:
    payload = {
        "sub": user_id,
        "role": role,
        "event_id": event_id,
        "exp": datetime.now(timezone.utc) + TOKEN_TTL,
        "iat": datetime.now(timezone.utc),
        "iss": "battleos",
    }
    return jwt.encode(payload, _jwt_secret(), algorithm=JWT_ALG)


def _decode_token(token: str) -> dict:
    try:
        return jwt.decode(token, _jwt_secret(), algorithms=[JWT_ALG], issuer="battleos")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# --- Auth dependency ---------------------------------------------------------

def get_current_user(request: Request) -> dict:
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = auth_header[7:]
    payload = _decode_token(token)

    sb = _supabase()
    user_resp = (
        sb.table("users")
        .select("id, username, role, event_id, events!inner(id, name, code)")
        .eq("id", payload["sub"])
        .limit(1)
        .execute()
    )
    if not user_resp.data:
        raise HTTPException(status_code=401, detail="User no longer exists")
    row = user_resp.data[0]
    return {
        "id": row["id"],
        "username": row["username"],
        "role": row["role"],
        "event": row["events"],
    }


# --- Schemas -----------------------------------------------------------------

class LoginRequest(BaseModel):
    event_code: str = Field(..., min_length=1, max_length=64)
    username: str = Field(..., min_length=1, max_length=64)
    password: str = Field(..., min_length=1, max_length=256)


class EventOut(BaseModel):
    id: str
    name: str
    code: str


class UserOut(BaseModel):
    id: str
    username: str
    role: str
    event: EventOut


class LoginResponse(BaseModel):
    token: str
    user: UserOut


# --- Router ------------------------------------------------------------------

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=LoginResponse)
def login(body: LoginRequest):
    sb = _supabase()

    # 1. Resolve event by code
    ev_resp = (
        sb.table("events")
        .select("id, name, code")
        .eq("code", body.event_code.strip())
        .limit(1)
        .execute()
    )
    if not ev_resp.data:
        # Generic message to avoid leaking which field was wrong.
        raise HTTPException(status_code=401, detail="Invalid credentials")
    event = ev_resp.data[0]

    # 2. Resolve user within the event by username
    u_resp = (
        sb.table("users")
        .select("id, username, password_hash, role")
        .eq("event_id", event["id"])
        .eq("username", body.username.strip())
        .limit(1)
        .execute()
    )
    if not u_resp.data:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    user = u_resp.data[0]

    # 3. Verify password
    try:
        ok = bcrypt.checkpw(
            body.password.encode("utf-8"),
            user["password_hash"].encode("utf-8"),
        )
    except (ValueError, TypeError):
        ok = False
    if not ok:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # 4. Issue token
    token = _create_token(user_id=user["id"], role=user["role"], event_id=event["id"])

    return {
        "token": token,
        "user": {
            "id": user["id"],
            "username": user["username"],
            "role": user["role"],
            "event": event,
        },
    }


@router.get("/me", response_model=UserOut)
def me(current=Depends(get_current_user)):
    return current
