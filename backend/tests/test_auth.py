"""BattleOS - backend auth integration tests against Supabase."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://rhythm-clash-6.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

EVENT_CODE = "DEMO2026"

USERS = [
    ("admin", "admin123", "admin"),
    ("reg1", "reg123", "registration"),
    ("judge1", "judge123", "judge"),
    ("emcee", "emcee123", "emcee"),
]


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.mark.parametrize("username,password,role", USERS)
def test_login_success_each_role(session, username, password, role):
    res = session.post(
        f"{API}/auth/login",
        json={"event_code": EVENT_CODE, "username": username, "password": password},
        timeout=20,
    )
    assert res.status_code == 200, res.text
    data = res.json()
    assert "token" in data and isinstance(data["token"], str) and len(data["token"]) > 20
    assert data["user"]["username"] == username
    assert data["user"]["role"] == role
    assert data["user"]["event"]["code"] == EVENT_CODE


def test_login_wrong_password(session):
    res = session.post(
        f"{API}/auth/login",
        json={"event_code": EVENT_CODE, "username": "admin", "password": "wrongpass"},
        timeout=20,
    )
    assert res.status_code == 401


def test_login_wrong_event_code(session):
    res = session.post(
        f"{API}/auth/login",
        json={"event_code": "NOPE", "username": "admin", "password": "admin123"},
        timeout=20,
    )
    assert res.status_code == 401


def test_me_with_token(session):
    res = session.post(
        f"{API}/auth/login",
        json={"event_code": EVENT_CODE, "username": "admin", "password": "admin123"},
        timeout=20,
    )
    assert res.status_code == 200
    token = res.json()["token"]
    me = session.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {token}"}, timeout=20)
    assert me.status_code == 200
    data = me.json()
    assert data["username"] == "admin"
    assert data["role"] == "admin"
    assert data["event"]["code"] == EVENT_CODE


def test_me_without_token(session):
    res = session.get(f"{API}/auth/me", timeout=20)
    assert res.status_code == 401


def test_me_with_bad_token(session):
    res = session.get(f"{API}/auth/me", headers={"Authorization": "Bearer not-a-real-token"}, timeout=20)
    assert res.status_code == 401
