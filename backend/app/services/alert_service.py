"""
CrimeTrace AI — Alert Service
Owner: Backend Lead | Creates alerts, logs to blockchain, triggers notifications.
"""
import logging
import random
from datetime import datetime, timezone
from typing import Optional, Dict, Any

from sqlalchemy.orm import Session

from app.models.alert import Alert

logger = logging.getLogger(__name__)

# Global blockchain reference — set by main.py at startup
blockchain = None


def set_blockchain(bc: Any) -> None:
    """Set the blockchain instance (MockBlockchain or FabricClient)."""
    global blockchain
    blockchain = bc


def _generate_alert_id() -> str:
    """Generate a unique alert ID like ALT-XXXX."""
    return f"ALT-{random.randint(1000, 9999)}"


def _severity_from_score(risk_score: float) -> str:
    """Derive severity label from risk score."""
    if risk_score >= 0.8:
        return "High"
    if risk_score >= 0.6:
        return "Medium"
    return "Low"


def create_alert(
    db: Session,
    complaint_data: Dict[str, Any],
    risk_score: float,
    predicted_location: Optional[Dict[str, Any]] = None,
    actor_role: str = "system_ml_pipeline",
    actor_email: str = "ai-engine@i4c.gov.in",
) -> Alert:
    """
    Create alert flow:
    1. Save Alert record to PostgreSQL
    2. blockchain.log_action("ALERT_CREATED", ...) → get tx_hash
    3. Update alert.tx_hash in DB
    4. If risk_score > 0.8 → trigger Celery notification task
    5. Return alert with tx_hash
    """
    alert_id = _generate_alert_id()
    severity = _severity_from_score(risk_score)

    alert = Alert(
        alert_id=alert_id,
        state=complaint_data.get("state", "Unknown"),
        district=complaint_data.get("district", "Unknown"),
        lat=complaint_data.get("lat", 0.0),
        lng=complaint_data.get("lng", 0.0),
        risk_score=risk_score,
        severity=severity,
        crime_type=complaint_data.get("crime_type", "Unknown"),
        amount_at_risk=complaint_data.get("amount_at_risk", 0.0),
        predicted_window=complaint_data.get("predicted_window", "Next 2-4 hrs"),
        target_banks=complaint_data.get("target_banks"),
        mule_accounts=complaint_data.get("mule_accounts", 0),
        recommendation=complaint_data.get("recommendation"),
        status="Active",
    )

    # Step 1: Save to DB
    db.add(alert)
    db.flush()

    # Step 2: Log to blockchain
    tx_hash = None
    if blockchain:
        tx_hash = blockchain.log_action(
            action_type="ALERT_CREATED",
            actor=f"{actor_role}:{actor_email}",
            data={
                "alert_id": alert_id,
                "district": alert.district,
                "state": alert.state,
                "risk_score": risk_score,
                "severity": severity,
                "amount_at_risk": alert.amount_at_risk,
            },
        )

    # Step 3: Update tx_hash
    alert.blockchain_tx = tx_hash
    db.commit()
    db.refresh(alert)

    # Step 4: Trigger notifications if high risk
    if risk_score > 0.8:
        try:
            from app.tasks.alert_tasks import send_alert_notifications
            send_alert_notifications.delay(alert.id)
            logger.info("Celery notification task dispatched for alert %s", alert_id)
        except Exception as e:
            logger.warning("Could not dispatch Celery task: %s", e)

    logger.info("Created alert %s (risk=%.2f, severity=%s, tx=%s)", alert_id, risk_score, severity, tx_hash)
    return alert


def resolve_alert(
    db: Session,
    alert_id: str,
    actor_role: str = "admin",
    actor_email: str = "admin@i4c.gov.in",
) -> Optional[Dict[str, Any]]:
    """
    Mark alert as resolved. Log resolution to blockchain.
    Returns resolve response dict or None if alert not found.
    """
    alert = db.query(Alert).filter(Alert.alert_id == alert_id).first()
    if not alert:
        return None

    alert.status = "Resolved"
    alert.resolved_at = datetime.now(timezone.utc)

    tx_hash = None
    if blockchain:
        tx_hash = blockchain.log_action(
            action_type="ALERT_RESOLVED",
            actor=f"{actor_role}:{actor_email}",
            data={
                "alert_id": alert_id,
                "resolved_at": alert.resolved_at.isoformat(),
            },
        )

    db.commit()
    db.refresh(alert)

    logger.info("Resolved alert %s (tx=%s)", alert_id, tx_hash)
    return {
        "success": True,
        "message": f"Alert {alert_id} marked as resolved and committed to blockchain",
        "tx_hash": tx_hash,
    }
