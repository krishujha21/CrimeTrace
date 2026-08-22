"""
CrimeTrace AI — Alerts API Tests
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def _get_token(email: str, password: str) -> str:
    response = client.post(
        "/api/auth/login",
        json={"email": email, "password": password},
    )
    return response.json()["access_token"]


def test_get_alerts_list():
    """Assert successful retrieval of alerts list."""
    token = _get_token("officer@up.police.gov.in", "lea123")
    response = client.get(
        "/api/alerts/",
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_create_alert_admin_authorized():
    """Assert admin can create alert."""
    token = _get_token("admin@i4c.gov.in", "admin123")
    alert_payload = {
        "state": "Uttar Pradesh",
        "district": "Lucknow",
        "lat": 26.8467,
        "lng": 80.9462,
        "risk_score": 0.85,
        "crime_type": "Investment Fraud",
        "amount_at_risk": 500000.0,
        "predicted_window": "Next 2-4 hrs",
        "target_banks": ["SBI", "HDFC"],
        "mule_accounts": 3,
        "recommendation": "Debit freeze primary UPI targets.",
    }
    response = client.post(
        "/api/alerts/",
        json=alert_payload,
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 201
    data = response.json()
    assert "id" in data
    assert data["risk_score"] == 0.85
    assert data["blockchain_tx"] is not None


def test_create_alert_bank_unauthorized():
    """Assert bank role cannot create alert (should return 403)."""
    token = _get_token("nodal@sbi.co.in", "bank123")
    alert_payload = {
        "state": "Uttar Pradesh",
        "district": "Lucknow",
        "lat": 26.8467,
        "lng": 80.9462,
        "risk_score": 0.85,
        "crime_type": "Investment Fraud",
        "amount_at_risk": 500000.0,
    }
    response = client.post(
        "/api/alerts/",
        json=alert_payload,
        headers={"Authorization": f"Bearer {token}"},
    )
    assert response.status_code == 403


def test_resolve_alert():
    """Assert LEA officer can resolve alert."""
    admin_token = _get_token("admin@i4c.gov.in", "admin123")
    alert_payload = {
        "state": "Rajasthan",
        "district": "Jaipur",
        "lat": 26.9124,
        "lng": 75.7873,
        "risk_score": 0.72,
        "crime_type": "OTP Scam",
        "amount_at_risk": 150000.0,
    }
    # Create the alert first
    create_res = client.post(
        "/api/alerts/",
        json=alert_payload,
        headers={"Authorization": f"Bearer {admin_token}"},
    )
    alert_id = create_res.json()["id"]

    # Resolve alert
    lea_token = _get_token("officer@up.police.gov.in", "lea123")
    resolve_res = client.patch(
        f"/api/alerts/{alert_id}/resolve",
        headers={"Authorization": f"Bearer {lea_token}"},
    )
    assert resolve_res.status_code == 200
    assert resolve_res.json()["success"] is True
    assert resolve_res.json()["tx_hash"] is not None
