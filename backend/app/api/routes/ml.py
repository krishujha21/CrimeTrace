"""
CrimeTrace AI — ML Admin Routes
POST /api/ml/retrain — Retrain ML models asynchronously (admin only)
"""
import logging
from typing import Dict, Any

from fastapi import APIRouter, Depends, status, HTTPException

from app.api.dependencies import get_current_user, require_role
from app.tasks.ml_tasks import retrain_models

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/ml", tags=["ml"])


@router.post("/retrain", status_code=status.HTTP_202_ACCEPTED)
def trigger_retraining(
    current_user: Dict[str, Any] = Depends(require_role(["admin"])),
) -> Dict[str, str]:
    """
    Trigger retraining of DBSCAN and XGBoost models on latest complaints data.
    Runs asynchronously via Celery.
    """
    logger.info("Model retraining triggered by admin %s", current_user.get("sub"))

    try:
        task = retrain_models.delay()
        return {
            "status": "accepted",
            "message": "Retraining task dispatched to background worker",
            "task_id": task.id,
        }
    except Exception as e:
        logger.error("Failed to dispatch retraining task: %s", e)
        # Fallback to local synchronous retraining if Celery/Redis is down
        logger.info("Attempting synchronous fallback training...")
        try:
            from app.ml.hotspot_model import load_or_train
            load_or_train()
            return {
                "status": "completed",
                "message": "Retraining completed successfully via synchronous fallback (Celery/Redis unavailable)",
                "task_id": "fallback-sync-task",
            }
        except Exception as ex:
            logger.error("Synchronous fallback training also failed: %s", ex)
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Retraining task dispatch failed: {str(e)}"
            )
