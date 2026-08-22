"""
CrimeTrace AI — Audit Routes
GET /api/audit/logs          — Paginated blockchain logs
GET /api/audit/logs/{tx_hash} — Transaction details by hash
"""
import logging
from typing import List, Dict, Any, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.core.database import get_db
from app.services import alert_service

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/audit", tags=["audit"])


@router.get("/logs")
def get_audit_logs(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> List[Dict[str, Any]]:
    """Retrieve audit logs directly from the blockchain ledger (Mock or Fabric)."""
    logger.info("Audit logs requested by %s, page=%d, limit=%d", current_user.get("sub"), page, limit)

    bc = alert_service.blockchain
    if not bc:
        logger.warning("Blockchain client not initialized")
        return []

    return bc.get_logs(page=page, limit=limit)


@router.get("/logs/{tx_hash}")
def get_audit_log_by_hash(
    tx_hash: str,
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> Dict[str, Any]:
    """Retrieve single ledger entry by its transaction hash."""
    logger.info("Audit transaction %s requested by %s", tx_hash, current_user.get("sub"))

    bc = alert_service.blockchain
    if not bc:
        raise HTTPException(status_code=500, detail="Blockchain client not initialized")

    entry = bc.get_by_hash(tx_hash)
    if not entry:
        raise HTTPException(status_code=404, detail=f"Transaction {tx_hash} not found on ledger")

    return entry
