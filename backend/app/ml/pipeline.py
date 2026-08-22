"""
CrimeTrace AI — ML Pipeline
Owner: ML Team | get_live_heatmap() is the single entry point for the /api/heatmap/live route.
If any step fails → log error → return DUMMY_HOTSPOTS fallback list.
NEVER raise exception to the caller.
"""
import logging
from typing import List, Dict, Any, Optional

import numpy as np
import pandas as pd
from sqlalchemy.orm import Session

from app.ml.dummy_data import CRIME_TYPE_DISPLAY

logger = logging.getLogger(__name__)

# Hardcoded fallback hotspots — returned when ALL else fails
DUMMY_HOTSPOTS: List[Dict[str, Any]] = [
    {"lat": 28.6139, "lng": 77.2090, "intensity": 0.95, "district": "Central Delhi", "state": "Delhi", "risk_score": 0.92, "crime_type": "Digital Arrest Scam", "predicted_window": "Next 2-4 hrs"},
    {"lat": 25.5941, "lng": 85.1376, "intensity": 0.91, "district": "Patna", "state": "Bihar", "risk_score": 0.94, "crime_type": "Digital Arrest Scam", "predicted_window": "Immediate (1-2 hrs)"},
    {"lat": 24.2170, "lng": 86.6433, "intensity": 0.94, "district": "Deoghar", "state": "Jharkhand", "risk_score": 0.96, "crime_type": "Cyber Syndicate Mule Hub", "predicted_window": "Immediate (< 2 hrs)"},
    {"lat": 19.0760, "lng": 72.8777, "intensity": 0.96, "district": "Mumbai Suburban", "state": "Maharashtra", "risk_score": 0.95, "crime_type": "Crypto Trading Fraud", "predicted_window": "Immediate (< 1 hr)"},
    {"lat": 12.9716, "lng": 77.5946, "intensity": 0.92, "district": "Bengaluru Urban", "state": "Karnataka", "risk_score": 0.93, "crime_type": "Digital Arrest Scam", "predicted_window": "Next 1-3 hrs"},
    {"lat": 26.8467, "lng": 80.9462, "intensity": 0.88, "district": "Lucknow", "state": "Uttar Pradesh", "risk_score": 0.89, "crime_type": "KYC Update Mule Ring", "predicted_window": "Next 3-6 hrs"},
    {"lat": 27.5530, "lng": 76.6346, "intensity": 0.89, "district": "Alwar", "state": "Rajasthan", "risk_score": 0.91, "crime_type": "Mule Account Ring", "predicted_window": "Immediate (< 2 hrs)"},
    {"lat": 22.5726, "lng": 88.3639, "intensity": 0.81, "district": "Kolkata", "state": "West Bengal", "risk_score": 0.84, "crime_type": "Fake Stock Trading App", "predicted_window": "Next 3-6 hrs"},
    {"lat": 26.9124, "lng": 75.7873, "intensity": 0.83, "district": "Jaipur", "state": "Rajasthan", "risk_score": 0.86, "crime_type": "Sextortion / Blackmail", "predicted_window": "Next 2-5 hrs"},
    {"lat": 18.5204, "lng": 73.8567, "intensity": 0.84, "district": "Pune", "state": "Maharashtra", "risk_score": 0.87, "crime_type": "Corporate Impersonation", "predicted_window": "Next 2-4 hrs"},
]

# Time windows for predicted risk
WINDOW_MAP = {
    (0.90, 1.01): "Immediate (< 1 hr)",
    (0.85, 0.90): "Immediate (1-2 hrs)",
    (0.75, 0.85): "Next 2-4 hrs",
    (0.65, 0.75): "Next 4-6 hrs",
    (0.50, 0.65): "Next 6-12 hrs",
    (0.0, 0.50): "Next 12-24 hrs",
}


def _get_window(risk_score: float) -> str:
    """Map risk score to a human-readable predicted withdrawal window."""
    for (lo, hi), label in WINDOW_MAP.items():
        if lo <= risk_score < hi:
            return label
    return "Next 2-4 hrs"


def get_live_heatmap(db: Optional[Session] = None) -> List[Dict[str, Any]]:
    """
    Main ML pipeline entry point.
    1. Pull latest 500 complaints from DB
    2. Run feature engineering
    3. Run DBSCAN + XGBoost
    4. Return heatmap list

    If any step fails → log error → return DUMMY_HOTSPOTS.
    NEVER raises an exception.
    """
    try:
        from app.models.complaint import Complaint
        from app.ml.feature_engineering import extract_features
        from app.ml.hotspot_model import load_or_train

        # Step 1: Load complaints from DB
        if db is not None:
            complaints = (
                db.query(Complaint)
                .order_by(Complaint.timestamp.desc())
                .limit(500)
                .all()
            )

            if not complaints:
                logger.warning("No complaints in DB — returning dummy hotspots")
                return DUMMY_HOTSPOTS

            records = []
            for c in complaints:
                records.append({
                    "complaint_id": c.complaint_id,
                    "timestamp": c.timestamp,
                    "state": c.state,
                    "district": c.district,
                    "lat": c.lat,
                    "lng": c.lng,
                    "amount_lost": c.amount_lost,
                    "crime_type": c.crime_type,
                    "mule_account_flag": c.mule_account_flag,
                    "withdrawal_attempted": c.withdrawal_attempted,
                    "withdrawal_location_lat": c.withdrawal_location_lat,
                    "withdrawal_location_lng": c.withdrawal_location_lng,
                    "time_to_withdrawal_hours": c.time_to_withdrawal_hours,
                })
            df = pd.DataFrame(records)
        else:
            # No DB session — generate on the fly
            from app.ml.dummy_data import generate_synthetic_data
            df = generate_synthetic_data(n_records=500)

        # Step 2: Feature engineering
        features_df, feature_cols = extract_features(df)

        # Step 3: Load or train models
        dbscan_model, scaler, xgb_model = load_or_train()

        # Step 4: Predict
        X = features_df[feature_cols].values
        withdrawal_probs = xgb_model.predict_proba(X)[:, 1]

        # Cluster with DBSCAN
        geo_data = df[["lat", "lng", "amount_lost"]].values
        geo_scaled = scaler.transform(geo_data)
        cluster_labels = dbscan_model.fit_predict(geo_scaled)

        # Build heatmap entries — group by district, take highest risk
        features_df["withdrawal_prob"] = withdrawal_probs
        features_df["cluster_id"] = cluster_labels

        # Aggregate by district → take record with highest withdrawal probability
        grouped = features_df.groupby("district").agg({
            "lat": "mean",
            "lng": "mean",
            "withdrawal_prob": "max",
            "state": "first",
            "crime_type": "first",
            "amount_lost": "sum",
        }).reset_index()

        # Sort by risk and take top 20
        grouped = grouped.sort_values("withdrawal_prob", ascending=False).head(20)

        heatmap: List[Dict[str, Any]] = []
        for _, row in grouped.iterrows():
            risk_score = round(float(row["withdrawal_prob"]), 2)
            # Ensure minimum risk score of 0.5 for visual impact
            risk_score = max(risk_score, 0.50)
            crime_display = CRIME_TYPE_DISPLAY.get(row["crime_type"], row["crime_type"])
            heatmap.append({
                "lat": round(float(row["lat"]), 4),
                "lng": round(float(row["lng"]), 4),
                "intensity": risk_score,
                "district": row["district"],
                "state": row["state"],
                "risk_score": risk_score,
                "crime_type": crime_display,
                "predicted_window": _get_window(risk_score),
            })

        logger.info("ML pipeline returned %d hotspot predictions", len(heatmap))
        return heatmap

    except Exception as e:
        logger.error("ML pipeline failed — returning dummy hotspots: %s", e, exc_info=True)
        return DUMMY_HOTSPOTS
