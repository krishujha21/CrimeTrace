"""
CrimeTrace AI — Reports Routes
POST /api/reports/generate — Generate state-specific intelligence reports
"""
import logging
from typing import Dict, Any

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.database import get_db
from app.schemas.report import ReportRequest, ReportResponse
from app.services import report_service

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.post("/generate", response_model=ReportResponse, status_code=status.HTTP_201_CREATED)
def generate_tactical_report(
    body: ReportRequest,
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> ReportResponse:
    """
    Generate tactical intelligence reports aggregated on complaint statistics.
    Commits report signature to blockchain ledger.
    """
    logger.info(
        "Generating tactical report for state %s by actor %s",
        body.state,
        current_user.get("sub"),
    )

    report = report_service.generate_report(
        db=db,
        state=body.state,
        date_from=body.date_from,
        date_to=body.date_to,
        actor_email=current_user.get("sub", "admin@i4c.gov.in")
    )

    return ReportResponse(
        report_id=report["report_id"],
        state=report["state"],
        date_from=report["date_from"],
        date_to=report["date_to"],
        generated_at=report["generated_at"],
        top_hotspots=report["top_hotspots"],
        total_predicted_withdrawals=report["total_predicted_withdrawals"],
        estimated_funds_at_risk_crores=report["estimated_funds_at_risk_crores"],
        recommended_deployment_zones=report["recommended_deployment_zones"],
        mule_ring_signatures=report.get("mule_ring_signatures", []),
        blockchain_tx=report.get("blockchain_tx")
    )
export_router = router
