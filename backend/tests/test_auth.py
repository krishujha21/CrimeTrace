"""
CrimeTrace AI — Authentication Tests
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_login_demo_users():
    """Assert successful login with all 3 demo credentials."""
    users = [
        ("admin@i4c.gov.in", "admin123", "admin"),
        ("officer@up.police.gov.in", "lea123", "lea"),
        ("nodal@sbi.co.in", "bank123", "bank"),
    ]
    for email, password, expected_role in users:
        response = client.post(
            "/api/auth/login",
            json={"email": email, "password": password},
        )
        assert response.status_code == 200
        data = response.json()
        assert "access_token" in data
        assert data["role"] == expected_role
        assert data["user"]["email"] == email


def test_login_invalid():
    """Assert 401 on incorrect credentials."""
    response = client.post(
        "/api/auth/login",
        json={"email": "admin@i4c.gov.in", "password": "wrongpassword"},
    )
    assert response.status_code == 401


def test_get_me_protected():
    """Assert 401 on /me route without token."""
    response = client.get("/api/auth/me")
    assert response.status_code == 401


def test_get_me_success():
    """Assert authenticated retrieval of current user info."""
    login_response = client.post(
        "/api/auth/login",
        json={"email": "admin@i4c.gov.in", "password": "admin123"},
    )
    token = login_response.json()["access_token"]

    response = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "admin@i4c.gov.in"
    assert data["role"] == "admin"
