"""
BattleOS — events CRUD (admin only).

Endpoints (mounted at /api/events):
    GET    /api/events              list events
    POST   /api/events              create event
    GET    /api/events/{event_id}   get one
    PATCH  /api/events/{event_id}   update event
    POST   /api/events/{event_id}/archive
    DELETE /api/events/{event_id}   delete event
"""

from __future__ import annotations

import os
import re
from datetime import date, datetime, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field, field_validator
from supabase import Client, create_client

from auth import get_current_user

EVENT_STATUSES = (
    "Draft",
    "Registration Open",
    "Live",
    "Completed",
    "Archived",
)

CODE_RE = re.compile(r"^[A-Z0-9][A-Z0-9_-]{1,31}$")

router = APIRouter(prefix="/events", tags=["events"])


def _supabase() -> Client:
    return create_client(
        os.environ["SUPABASE_URL"],
        os.environ["SUPABASE_SERVICE_ROLE_KEY"],
    )


# --- Auth --------------------------------------------------------------------

def require_admin(user: dict = Depends(get_current_user)) -> dict:
    if user.get("role") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )
    return user


# --- Schemas -----------------------------------------------------------------

class EventCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    code: str = Field(..., min_length=2, max_length=32)
    venue: Optional[str] = Field(None, max_length=160)
    city: Optional[str] = Field(None, max_length=80)
    country: Optional[str] = Field(None, max_length=80)
    event_date: Optional[date] = None
    status: str = Field(default="Draft")

    @field_validator("name")
    @classmethod
    def strip_name(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Event name is required")
        return v

    @field_validator("code")
    @classmethod
    def normalize_code(cls, v: str) -> str:
        v = v.strip().upper()
        if not CODE_RE.match(v):
            raise ValueError(
                "Event code must be 2–32 chars: A–Z, 0–9, underscore, hyphen"
            )
        return v

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: str) -> str:
        if v not in EVENT_STATUSES:
            raise ValueError(f"Status must be one of: {', '.join(EVENT_STATUSES)}")
        return v

    @field_validator("venue", "city", "country", mode="before")
    @classmethod
    def empty_to_none(cls, v):
        if v is None:
            return None
        if isinstance(v, str):
            v = v.strip()
            return v or None
        return v


class EventUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=120)
    code: Optional[str] = Field(None, min_length=2, max_length=32)
    venue: Optional[str] = Field(None, max_length=160)
    city: Optional[str] = Field(None, max_length=80)
    country: Optional[str] = Field(None, max_length=80)
    event_date: Optional[date] = None
    status: Optional[str] = None

    @field_validator("name")
    @classmethod
    def strip_name(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return v
        v = v.strip()
        if not v:
            raise ValueError("Event name is required")
        return v

    @field_validator("code")
    @classmethod
    def normalize_code(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return v
        v = v.strip().upper()
        if not CODE_RE.match(v):
            raise ValueError(
                "Event code must be 2–32 chars: A–Z, 0–9, underscore, hyphen"
            )
        return v

    @field_validator("status")
    @classmethod
    def validate_status(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return v
        if v not in EVENT_STATUSES:
            raise ValueError(f"Status must be one of: {', '.join(EVENT_STATUSES)}")
        return v

    @field_validator("venue", "city", "country", mode="before")
    @classmethod
    def empty_str(cls, v):
        if v is None:
            return None
        if isinstance(v, str):
            return v.strip()
        return v


class EventOut(BaseModel):
    id: str
    name: str
    code: str
    venue: Optional[str] = None
    city: Optional[str] = None
    country: Optional[str] = None
    event_date: Optional[date] = None
    status: str
    participant_count: int = 0
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


# --- Helpers -----------------------------------------------------------------

EVENT_SELECT = (
    "id, name, code, venue, city, country, event_date, status, "
    "created_at, updated_at"
)


def _row_to_event(row: dict) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "code": row["code"],
        "venue": row.get("venue"),
        "city": row.get("city"),
        "country": row.get("country"),
        "event_date": row.get("event_date"),
        "status": row.get("status") or "Draft",
        "participant_count": 0,  # Sprint 1 placeholder
        "created_at": row.get("created_at"),
        "updated_at": row.get("updated_at") or row.get("created_at"),
    }


def _is_unique_violation(exc: Exception) -> bool:
    msg = str(exc).lower()
    return "duplicate" in msg or "unique" in msg or "23505" in msg


def _code_taken(sb, code: str, exclude_id: Optional[str] = None) -> bool:
    q = sb.table("events").select("id").eq("code", code).limit(1)
    resp = q.execute()
    if not resp.data:
        return False
    if exclude_id and resp.data[0]["id"] == exclude_id:
        return False
    return True


def _get_event_or_404(sb, event_id: str) -> dict:
    resp = (
        sb.table("events")
        .select(EVENT_SELECT)
        .eq("id", event_id)
        .limit(1)
        .execute()
    )
    if not resp.data:
        raise HTTPException(status_code=404, detail="Event not found")
    return resp.data[0]


# --- Routes ------------------------------------------------------------------

@router.get("", response_model=List[EventOut])
def list_events(_admin: dict = Depends(require_admin)):
    sb = _supabase()
    try:
        resp = (
            sb.table("events")
            .select(EVENT_SELECT)
            .order("updated_at", desc=True)
            .execute()
        )
    except Exception:
        # Fallback if updated_at column not migrated yet
        resp = (
            sb.table("events")
            .select(
                "id, name, code, venue, city, country, event_date, status, created_at"
            )
            .order("created_at", desc=True)
            .execute()
        )
    return [_row_to_event(r) for r in (resp.data or [])]


@router.post("", response_model=EventOut, status_code=status.HTTP_201_CREATED)
def create_event(body: EventCreate, _admin: dict = Depends(require_admin)):
    sb = _supabase()
    if _code_taken(sb, body.code):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Event code already in use",
        )

    payload = {
        "name": body.name,
        "code": body.code,
        "venue": body.venue,
        "city": body.city,
        "country": body.country,
        "event_date": body.event_date.isoformat() if body.event_date else None,
        "status": body.status,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }

    try:
        resp = sb.table("events").insert(payload).execute()
    except Exception as exc:
        if _is_unique_violation(exc):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Event code already in use",
            ) from exc
        # Retry without updated_at if column missing
        payload.pop("updated_at", None)
        try:
            resp = sb.table("events").insert(payload).execute()
        except Exception as exc2:
            if _is_unique_violation(exc2):
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Event code already in use",
                ) from exc2
            raise HTTPException(status_code=500, detail=str(exc2)) from exc2

    if not resp.data:
        raise HTTPException(status_code=500, detail="Failed to create event")
    return _row_to_event(resp.data[0])


@router.get("/{event_id}", response_model=EventOut)
def get_event(event_id: str, _admin: dict = Depends(require_admin)):
    sb = _supabase()
    return _row_to_event(_get_event_or_404(sb, event_id))


@router.patch("/{event_id}", response_model=EventOut)
def update_event(
    event_id: str,
    body: EventUpdate,
    _admin: dict = Depends(require_admin),
):
    sb = _supabase()
    _get_event_or_404(sb, event_id)

    data = body.model_dump(exclude_unset=True)
    if "event_date" in data:
        data["event_date"] = (
            data["event_date"].isoformat() if data["event_date"] else None
        )
    if "code" in data and _code_taken(sb, data["code"], exclude_id=event_id):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Event code already in use",
        )

    if not data:
        return _row_to_event(_get_event_or_404(sb, event_id))

    data["updated_at"] = datetime.now(timezone.utc).isoformat()

    try:
        resp = sb.table("events").update(data).eq("id", event_id).execute()
    except Exception as exc:
        if _is_unique_violation(exc):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Event code already in use",
            ) from exc
        data.pop("updated_at", None)
        try:
            resp = sb.table("events").update(data).eq("id", event_id).execute()
        except Exception as exc2:
            if _is_unique_violation(exc2):
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Event code already in use",
                ) from exc2
            raise HTTPException(status_code=500, detail=str(exc2)) from exc2

    if not resp.data:
        raise HTTPException(status_code=404, detail="Event not found")
    return _row_to_event(resp.data[0])


@router.post("/{event_id}/archive", response_model=EventOut)
def archive_event(event_id: str, _admin: dict = Depends(require_admin)):
    sb = _supabase()
    _get_event_or_404(sb, event_id)
    payload = {
        "status": "Archived",
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }
    try:
        resp = sb.table("events").update(payload).eq("id", event_id).execute()
    except Exception:
        resp = (
            sb.table("events")
            .update({"status": "Archived"})
            .eq("id", event_id)
            .execute()
        )
    if not resp.data:
        raise HTTPException(status_code=404, detail="Event not found")
    return _row_to_event(resp.data[0])


@router.delete("/{event_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_event(event_id: str, admin: dict = Depends(require_admin)):
    sb = _supabase()
    _get_event_or_404(sb, event_id)

    # Prevent deleting the event the admin is currently signed into.
    current_event_id = (admin.get("event") or {}).get("id")
    if current_event_id and current_event_id == event_id:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cannot delete the event you are signed into",
        )

    sb.table("events").delete().eq("id", event_id).execute()
    return None
