"""BattleOS — admin events CRUD integration tests (live HTTP)."""
import os
import uuid

import pytest
import requests

BASE_URL = os.environ.get(
    "REACT_APP_BACKEND_URL",
    "https://rhythm-clash-6.preview.emergentagent.com",
).rstrip("/")
API = f"{BASE_URL}/api"
EVENT_CODE = "DEMO2026"


@pytest.fixture(scope="module")
def admin_token():
    res = requests.post(
        f"{API}/auth/login",
        json={
            "event_code": EVENT_CODE,
            "username": "admin",
            "password": "admin123",
        },
        timeout=20,
    )
    assert res.status_code == 200, res.text
    return res.json()["token"]


@pytest.fixture(scope="module")
def judge_token():
    res = requests.post(
        f"{API}/auth/login",
        json={
            "event_code": EVENT_CODE,
            "username": "judge1",
            "password": "judge123",
        },
        timeout=20,
    )
    assert res.status_code == 200, res.text
    return res.json()["token"]


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def test_events_require_auth():
    res = requests.get(f"{API}/events", timeout=20)
    assert res.status_code == 401


def test_events_forbid_non_admin(judge_token):
    res = requests.get(
        f"{API}/events", headers=_auth(judge_token), timeout=20
    )
    assert res.status_code == 403


def test_list_create_update_archive_delete(admin_token):
    headers = _auth(admin_token)
    code = f"T{uuid.uuid4().hex[:7].upper()}"

    created = requests.post(
        f"{API}/events",
        headers=headers,
        json={
            "name": "Sprint Test Battle",
            "code": code,
            "venue": "Test Hall",
            "city": "Test City",
            "country": "TC",
            "status": "Draft",
        },
        timeout=20,
    )
    assert created.status_code == 201, created.text
    event = created.json()
    event_id = event["id"]
    assert event["code"] == code
    assert event["participant_count"] == 0

    listed = requests.get(f"{API}/events", headers=headers, timeout=20)
    assert listed.status_code == 200
    assert any(e["id"] == event_id for e in listed.json())

    # duplicate code
    dup = requests.post(
        f"{API}/events",
        headers=headers,
        json={"name": "Dup", "code": code},
        timeout=20,
    )
    assert dup.status_code == 409

    patched = requests.patch(
        f"{API}/events/{event_id}",
        headers=headers,
        json={"name": "Sprint Test Battle Updated", "status": "Registration Open"},
        timeout=20,
    )
    assert patched.status_code == 200, patched.text
    assert patched.json()["name"] == "Sprint Test Battle Updated"
    assert patched.json()["status"] == "Registration Open"

    archived = requests.post(
        f"{API}/events/{event_id}/archive",
        headers=headers,
        timeout=20,
    )
    assert archived.status_code == 200
    assert archived.json()["status"] == "Archived"

    deleted = requests.delete(
        f"{API}/events/{event_id}", headers=headers, timeout=20
    )
    assert deleted.status_code == 204


def test_cannot_delete_session_event(admin_token):
    headers = _auth(admin_token)
    me = requests.get(f"{API}/auth/me", headers=headers, timeout=20)
    assert me.status_code == 200
    session_event_id = me.json()["event"]["id"]

    res = requests.delete(
        f"{API}/events/{session_event_id}", headers=headers, timeout=20
    )
    assert res.status_code == 409
