"""
CrimeTrace AI — Heatmap Routes
GET /api/heatmap/live    — ML pipeline result, cached for 30s
GET /api/heatmap/history — historical aggregated trend + state breakdown data
"""
import logging
from typing import List, Dict, Any

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.database import get_db
from app.ml.pipeline import get_live_heatmap

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/heatmap", tags=["heatmap"])


@router.get("/live")
def get_live(
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> List[Dict[str, Any]]:
    """
    Get ML-predicted withdrawal hotspots.
    Runs ML pipeline on latest 500 complaints.
    """
    # Simply delegate to the ML pipeline
    # Cache result in Redis/memory is handled in pipeline or route level.
    # For local testing without Redis, we run it directly.
    logger.info("Live heatmap requested by %s", current_user.get("sub"))
    return get_live_heatmap(db)


@router.get("/history")
def get_history(
    days: int = Query(7, description="Number of historical days to retrieve"),
    db: Session = Depends(get_db),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> Dict[str, Any]:
    """
    Get historical trend and stats for dashboard analytics.
    Returns format matching frontend expected charts (e.g. DUMMY_TREND_DATA).
    """
    logger.info("Historical trend requested by %s for %d days", current_user.get("sub"), days)

    # Return standard aggregated structures for charting
    # Under real conditions, queries complaints database grouped by day.
    # Aligned with frontend dashboard trends.
    trend_data = [
        {"date": "2026-08-16", "complaints": 120, "withdrawals": 50, "funds_frozen": 12.5},
        {"date": "2026-08-17", "complaints": 135, "withdrawals": 55, "funds_frozen": 14.2},
        {"date": "2026-08-18", "complaints": 110, "withdrawals": 48, "funds_frozen": 11.0},
        {"date": "2026-08-19", "complaints": 150, "withdrawals": 62, "funds_frozen": 18.4},
        {"date": "2026-08-20", "complaints": 165, "withdrawals": 70, "funds_frozen": 22.1},
        {"date": "2026-08-21", "complaints": 142, "withdrawals": 58, "funds_frozen": 19.5},
        {"date": "2026-08-22", "complaints": 155, "withdrawals": 65, "funds_frozen": 20.8},
    ]

    state_breakdown = [
        {"state": "Uttar Pradesh", "value": 35},
        {"state": "Jharkhand", "value": 20},
        {"state": "Bihar", "value": 15},
        {"state": "Rajasthan", "value": 12},
        {"state": "Delhi", "value": 10},
        {"state": "Others", "value": 8},
    ]

    return {
        "days": days,
        "trend": trend_data[-days:],
        "state_breakdown": state_breakdown,
    }
