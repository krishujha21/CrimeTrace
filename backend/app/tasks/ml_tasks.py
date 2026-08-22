"""
CrimeTrace AI — ML Background Tasks
Owner: ML Team | Celery task for model retraining.
"""
import logging

from app.tasks.celery_app import celery_app

logger = logging.getLogger(__name__)


@celery_app.task(name="retrain_models", bind=True, max_retries=1)
def retrain_models(self) -> dict:
    """
    Celery task: Retrain DBSCAN + XGBoost on latest complaint data.
    """
    logger.info("Starting model retraining task...")

    try:
        from app.ml.dummy_data import generate_synthetic_data
        from app.ml.feature_engineering import extract_features
        from app.ml.hotspot_model import train_dbscan, train_xgboost, save_models

        # Generate fresh training data
        df = generate_synthetic_data()
        features_df, feature_cols = extract_features(df)

        # Train models
        dbscan, scaler = train_dbscan(df)
        xgb_model = train_xgboost(features_df, feature_cols)

        # Save
        save_models(dbscan, scaler, xgb_model)

        logger.info("Model retraining complete")
        return {"status": "completed", "records_trained": len(df)}

    except Exception as e:
        logger.error("Model retraining failed: %s", e)
        raise self.retry(exc=e, countdown=60)
