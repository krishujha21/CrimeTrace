"""
CrimeTrace AI — Alert Background Tasks
Owner: Backend Lead | Celery tasks for alert notifications.
"""
import logging

from app.tasks.celery_app import celery_app
from app.core.database import SessionLocal

logger = logging.getLogger(__name__)


@celery_app.task(name="send_alert_notifications", bind=True, max_retries=3)
def send_alert_notifications(self, alert_id: int) -> dict:
    """
    Celery task: Load alert from DB, dispatch email + webhook notifications.
    Retries up to 3 times on failure.
    """
    from app.models.alert import Alert
    from app.services.notification_service import send_email_alert, send_webhook_alert

    logger.info("Processing notification for alert ID %d", alert_id)

    db = SessionLocal()
    try:
        alert = db.query(Alert).filter(Alert.id == alert_id).first()
        if not alert:
            logger.warning("Alert %d not found in DB — skipping", alert_id)
            return {"status": "skipped", "reason": "alert_not_found"}

        alert_data = {
            "alert_id": alert.alert_id,
            "state": alert.state,
            "district": alert.district,
            "risk_score": alert.risk_score,
            "severity": alert.severity,
            "crime_type": alert.crime_type,
            "amount_at_risk": alert.amount_at_risk,
            "predicted_window": alert.predicted_window,
            "blockchain_tx": alert.blockchain_tx,
        }

        email_sent = send_email_alert(alert_data)
        webhook_sent = send_webhook_alert(alert_data)

        result = {
            "status": "completed",
            "alert_id": alert.alert_id,
            "email_sent": email_sent,
            "webhook_sent": webhook_sent,
        }
        logger.info("Notification result for %s: %s", alert.alert_id, result)
        return result

    except Exception as e:
        logger.error("Notification task failed for alert %d: %s", alert_id, e)
        raise self.retry(exc=e, countdown=30)
    finally:
        db.close()
