"""
BattleOS FastAPI entrypoint.

Auth and events use Supabase Postgres (service-role). MongoDB is not required.
"""

from __future__ import annotations

import logging
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

from auth import router as auth_router  # noqa: E402
from events import router as events_router  # noqa: E402

app = FastAPI(title="BattleOS API")
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "BattleOS API", "status": "ok"}


app.include_router(api_router)
app.include_router(auth_router, prefix="/api")
app.include_router(events_router, prefix="/api")

# Explicit origins only — never combine credentials with wildcard "*".
_raw_origins = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
)
allow_origins = [o.strip() for o in _raw_origins.split(",") if o.strip() and o.strip() != "*"]
if not allow_origins:
    allow_origins = ["http://localhost:3000", "http://127.0.0.1:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allow_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)
logger.info("CORS allow_origins=%s", allow_origins)
