"""
CrimeTrace AI — Notification Service
Owner: Backend Lead | Email (SMTP) and webhook alert notifications.
Both functions skip silently if credentials/URL not configured — never crash.
"""
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Dict, Any

import httpx

from app.core.config import settings

logger = logging.getLogger(__name__)


def send_email_alert(alert_data: Dict[str, Any]) -> bool:
    """
    Send alert notification via Gmail SMTP.
    If SMTP_EMAIL is not set → log info and skip. Never crash.
    """
    if not settings.SMTP_EMAIL or not settings.SMTP_PASSWORD:
        logger.info("Email not configured — skipping email notification")
        return False

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"[CrimeTrace] HIGH-RISK Alert: {alert_data.get('alert_id', 'N/A')} — {alert_data.get('district', '')}, {alert_data.get('state', '')}"
        msg["From"] = settings.SMTP_EMAIL
        msg["To"] = settings.SMTP_EMAIL  # Default: send to self

        body = f"""
CrimeTrace AI — Alert Notification

Alert ID: {alert_data.get('alert_id', 'N/A')}
State: {alert_data.get('state', 'N/A')}
District: {alert_data.get('district', 'N/A')}
Risk Score: {alert_data.get('risk_score', 'N/A')}
Severity: {alert_data.get('severity', 'N/A')}
Crime Type: {alert_data.get('crime_type', 'N/A')}
Amount at Risk: ₹{alert_data.get('amount_at_risk', 0):,.0f}
Predicted Window: {alert_data.get('predicted_window', 'N/A')}
Blockchain TX: {alert_data.get('blockchain_tx', 'N/A')}

This is an automated alert from CrimeTrace AI ML Engine.
        """.strip()

        msg.attach(MIMEText(body, "plain"))

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(settings.SMTP_EMAIL, settings.SMTP_PASSWORD)
            server.sendmail(settings.SMTP_EMAIL, [settings.SMTP_EMAIL], msg.as_string())

        logger.info("Email alert sent for %s", alert_data.get("alert_id"))
        return True

    except smtplib.SMTPException as e:
        logger.error("Failed to send email alert: %s", e)
        return False


def send_webhook_alert(alert_data: Dict[str, Any]) -> bool:
    """
    POST alert data to ALERT_WEBHOOK_URL.
    If URL not set → skip silently. Never crash.
    """
    if not settings.ALERT_WEBHOOK_URL:
        logger.info("Webhook URL not configured — skipping webhook notification")
        return False

    try:
        response = httpx.post(
            settings.ALERT_WEBHOOK_URL,
            json=alert_data,
            timeout=10.0,
        )
        response.raise_for_status()
        logger.info("Webhook alert sent for %s (status=%d)", alert_data.get("alert_id"), response.status_code)
        return True

    except httpx.HTTPError as e:
        logger.error("Failed to send webhook alert: %s", e)
        return False
