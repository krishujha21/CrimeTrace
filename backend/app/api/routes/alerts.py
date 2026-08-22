"""
CrimeTrace AI — Alerts Routes
GET   /api/alerts/       — Paginated, filterable alerts list
GET   /api/alerts/stats  — General statistics
GET   /api/alerts/{id}   — Single alert details
POST  /api/alerts/       — Create alert (admin only)
PATCH /api/alerts/{id}/resolve — Mark alert resolved (admin + lea)
"""
import logging
from typing import List, Dict, Any, Optional
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.api.dependencies import get_current_user, require_role
from app.core.database import get_db
from app.models.alert import Alert
from app.schemas.alert import AlertCreate, AlertResponse, AlertResolveResponse, AlertStatsResponse
from app.services import alert_service

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/alerts", tags=["alerts"])


@router.get("/stats", response_model=AlertStatsResponse)
def get_stats(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> AlertStatsResponse:
    """Get general dashboard statistics for alerts."""
    logger.info("Alert stats requested by %s", current_user.get("sub"))

    total = db.query(Alert).count()
    high_risk = db.query(Alert).filter(Alert.risk_score >= 0.8).count()
    active = db.query(Alert).filter(Alert.status == "Active").count()
    resolved = db.query(Alert).filter(Alert.status == "Resolved").count()

    # Sum of amount_at_risk for active alerts where risk_score >= 0.8 to represent funds frozen / at risk
    funds_sum = db.query(func.sum(Alert.amount_at_risk)).filter(Alert.status == "Resolved").scalar() or 0.0
    # convert to Lakhs
    funds_frozen_lakh = round(funds_sum / 100000.0, 2)

    return AlertStatsResponse(
        total=total,
        high_risk=high_risk,
        active=active,
        resolved=resolved,
        funds_frozen_lakh=funds_frozen_lakh
    )


@router.get("/", response_model=List[AlertResponse])
def get_alerts(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    state: Optional[str] = None,
    severity: Optional[str] = None,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> List[AlertResponse]:
    """Retrieve paginated and filtered alerts."""
    logger.info("Alert list requested by %s", current_user.get("sub"))

    query = db.query(Alert)

    if state:
        query = query.filter(Alert.state == state)
    if severity:
        query = query.filter(Alert.severity == severity)
    if status:
        query = query.filter(Alert.status == status)

    # Order by newest first
    query = query.order_by(Alert.timestamp.desc())

    offset = (page - 1) * limit
    alerts = query.offset(offset).limit(limit).all()

    response = []
    for a in alerts:
        # Convert date to ISO format string for response compatibility
        timestamp_str = a.timestamp.isoformat() if hasattr(a.timestamp, "isoformat") else str(a.timestamp)
        response.append(AlertResponse(
            id=a.alert_id,
            timestamp=timestamp_str,
            state=a.state,
            district=a.district,
            lat=a.lat,
            lng=a.lng,
            risk_score=a.risk_score,
            severity=a.severity,
            crime_type=a.crime_type,
            amount_at_risk=a.amount_at_risk,
            predicted_window=a.predicted_window,
            target_banks=a.target_banks or [],
            mule_accounts=a.mule_accounts,
            status=a.status,
            blockchain_tx=a.blockchain_tx,
            recommendation=a.recommendation
        ))

    return response


@router.get("/{alert_id}", response_model=AlertResponse)
def get_alert_by_id(
    alert_id: str,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> AlertResponse:
    """Retrieve detailed information of a single alert by ID."""
    logger.info("Alert detail %s requested by %s", alert_id, current_user.get("sub"))

    a = db.query(Alert).filter(Alert.alert_id == alert_id).first()
    if not a:
        raise HTTPException(status_code=404, detail=f"Alert {alert_id} not found")

    timestamp_str = a.timestamp.isoformat() if hasattr(a.timestamp, "isoformat") else str(a.timestamp)

    return AlertResponse(
        id=a.alert_id,
        timestamp=timestamp_str,
        state=a.state,
        district=a.district,
        lat=a.lat,
        lng=a.lng,
        risk_score=a.risk_score,
        severity=a.severity,
        crime_type=a.crime_type,
        amount_at_risk=a.amount_at_risk,
        predicted_window=a.predicted_window,
        target_banks=a.target_banks or [],
        mule_accounts=a.mule_accounts,
        status=a.status,
        blockchain_tx=a.blockchain_tx,
        recommendation=a.recommendation
    )


@router.post("/", response_model=AlertResponse, status_code=status.HTTP_201_CREATED)
def create_new_alert(
    body: AlertCreate,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(require_role(["admin"])),
) -> AlertResponse:
    """
    Create a new alert manually. Restricted to Admin only.
    Dispatches notifications and commits transaction to blockchain.
    """
    complaint_data = {
        "state": body.state,
        "district": body.district,
        "lat": body.lat,
        "lng": body.lng,
        "crime_type": body.crime_type,
        "amount_at_risk": body.amount_at_risk,
        "predicted_window": body.predicted_window,
        "target_banks": body.target_banks,
        "mule_accounts": body.mule_accounts,
        "recommendation": body.recommendation
    }

    alert = alert_service.create_alert(
        db=db,
        complaint_data=complaint_data,
        risk_score=body.risk_score,
        actor_role=current_user.get("role", "admin"),
        actor_email=current_user.get("sub", "admin@i4c.gov.in")
    )

    timestamp_str = alert.timestamp.isoformat() if hasattr(alert.timestamp, "isoformat") else str(alert.timestamp)

    return AlertResponse(
        id=alert.alert_id,
        timestamp=timestamp_str,
        state=alert.state,
        district=alert.district,
        lat=alert.lat,
        lng=alert.lng,
        risk_score=alert.risk_score,
        severity=alert.severity,
        crime_type=alert.crime_type,
        amount_at_risk=alert.amount_at_risk,
        predicted_window=alert.predicted_window,
        target_banks=alert.target_banks or [],
        mule_accounts=alert.mule_accounts,
        status=alert.status,
        blockchain_tx=alert.blockchain_tx,
        recommendation=alert.recommendation
    )


@router.patch("/{alert_id}/resolve", response_model=AlertResolveResponse)
def resolve_existing_alert(
    alert_id: str,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(require_role(["admin", "lea"])),
) -> AlertResolveResponse:
    """
    Resolve an active alert. Restricted to Admins and LEAs.
    Logs resolution to blockchain.
    """
    result = alert_service.resolve_alert(
        db=db,
        alert_id=alert_id,
        actor_role=current_user.get("role", "user"),
        actor_email=current_user.get("sub", "officer@up.police.gov.in")
    )

    if not result:
        raise HTTPException(status_code=404, detail=f"Alert {alert_id} not found")

    return AlertResolveResponse(
        success=result["success"],
        message=result["message"],
        tx_hash=result["tx_hash"]
    )
