"""
CrimeTrace AI — Hotspot ML Models
Owner: ML Team | DBSCAN clustering + XGBoost classifier.
"""
import logging
import os
import pickle
from typing import Tuple, Optional

import numpy as np
import pandas as pd
from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler
from xgboost import XGBClassifier

from app.ml.feature_engineering import extract_features

logger = logging.getLogger(__name__)

MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "models")
DBSCAN_PATH = os.path.join(MODEL_DIR, "dbscan_model.pkl")
XGBOOST_PATH = os.path.join(MODEL_DIR, "hotspot_model.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")


def _ensure_model_dir() -> None:
    """Create models/ directory if it doesn't exist."""
    os.makedirs(MODEL_DIR, exist_ok=True)


def train_dbscan(df: pd.DataFrame) -> Tuple[DBSCAN, StandardScaler]:
    """
    Train DBSCAN on (lat, lng, amount_lost_normalized) for
    geographic hotspot clustering.
    """
    logger.info("Training DBSCAN model on %d records...", len(df))

    geo_features = df[["lat", "lng", "amount_lost"]].copy()
    scaler = StandardScaler()
    geo_scaled = scaler.fit_transform(geo_features)

    dbscan = DBSCAN(eps=0.5, min_samples=10)
    dbscan.fit(geo_scaled)

    n_clusters = len(set(dbscan.labels_)) - (1 if -1 in dbscan.labels_ else 0)
    logger.info("DBSCAN found %d clusters", n_clusters)

    return dbscan, scaler


def train_xgboost(df: pd.DataFrame, feature_cols: list) -> XGBClassifier:
    """
    Train XGBoost classifier to predict withdrawal_attempted (0/1).
    """
    logger.info("Training XGBoost classifier on %d records...", len(df))

    X = df[feature_cols].values
    y = df["withdrawal_attempted"].astype(int).values

    model = XGBClassifier(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        random_state=26184,
        use_label_encoder=False,
        eval_metric="logloss",
    )
    model.fit(X, y)

    train_acc = model.score(X, y)
    logger.info("XGBoost training accuracy: %.4f", train_acc)

    return model


def save_models(
    dbscan: DBSCAN,
    scaler: StandardScaler,
    xgb_model: XGBClassifier,
) -> None:
    """Save all trained models to disk."""
    _ensure_model_dir()

    with open(DBSCAN_PATH, "wb") as f:
        pickle.dump(dbscan, f)
    with open(SCALER_PATH, "wb") as f:
        pickle.dump(scaler, f)
    with open(XGBOOST_PATH, "wb") as f:
        pickle.dump(xgb_model, f)

    logger.info("Models saved to %s", MODEL_DIR)


def load_models() -> Tuple[Optional[DBSCAN], Optional[StandardScaler], Optional[XGBClassifier]]:
    """Load models from disk. Returns (None, None, None) if files missing."""
    try:
        with open(DBSCAN_PATH, "rb") as f:
            dbscan = pickle.load(f)
        with open(SCALER_PATH, "rb") as f:
            scaler = pickle.load(f)
        with open(XGBOOST_PATH, "rb") as f:
            xgb_model = pickle.load(f)
        logger.info("Models loaded from %s", MODEL_DIR)
        return dbscan, scaler, xgb_model
    except FileNotFoundError:
        logger.info("No saved models found — will train from scratch")
        return None, None, None


def load_or_train(df: Optional[pd.DataFrame] = None) -> Tuple[DBSCAN, StandardScaler, XGBClassifier]:
    """
    Load saved pkl models if they exist. Otherwise train on provided
    (or freshly generated) synthetic data and save.
    """
    dbscan, scaler, xgb_model = load_models()

    if dbscan is not None and scaler is not None and xgb_model is not None:
        return dbscan, scaler, xgb_model

    # Need to train
    if df is None:
        from app.ml.dummy_data import generate_synthetic_data
        df = generate_synthetic_data()

    features_df, feature_cols = extract_features(df)

    dbscan, scaler = train_dbscan(df)
    xgb_model = train_xgboost(features_df, feature_cols)

    save_models(dbscan, scaler, xgb_model)

    return dbscan, scaler, xgb_model
