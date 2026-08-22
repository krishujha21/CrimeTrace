"""
CrimeTrace AI — Feature Engineering
Owner: ML Team | Extracts ML features from raw complaint DataFrames.
"""
import logging
from typing import List

import numpy as np
import pandas as pd

logger = logging.getLogger(__name__)


def extract_features(df: pd.DataFrame) -> pd.DataFrame:
    """
    Extract predictive features from a complaints DataFrame.

    Features:
      - hour_of_day, day_of_week
      - amount_bracket (0-10k / 10k-1L / 1L-10L / 10L+)
      - crime_type_encoded, state_encoded, district_encoded
      - mule_account_flag
      - complaint_density_7d
      - time_since_last_complaint_in_district
    """
    logger.info("Extracting features from %d records", len(df))

    features = df.copy()

    # Ensure timestamp is datetime
    if not pd.api.types.is_datetime64_any_dtype(features["timestamp"]):
        features["timestamp"] = pd.to_datetime(features["timestamp"], errors="coerce")

    # Temporal features
    features["hour_of_day"] = features["timestamp"].dt.hour
    features["day_of_week"] = features["timestamp"].dt.dayofweek

    # Amount bracket
    features["amount_bracket"] = pd.cut(
        features["amount_lost"],
        bins=[0, 10000, 100000, 1000000, float("inf")],
        labels=[0, 1, 2, 3],
    ).astype(int)

    # Categorical encoding
    features["crime_type_encoded"] = features["crime_type"].astype("category").cat.codes
    features["state_encoded"] = features["state"].astype("category").cat.codes
    features["district_encoded"] = features["district"].astype("category").cat.codes

    # Mule flag as int
    features["mule_flag"] = features["mule_account_flag"].astype(int)

    # Complaint density in same district over last 7 days
    features = features.sort_values("timestamp")
    features["complaint_density_7d"] = features.groupby("district")["district"].transform(
        lambda x: x.rolling(window=50, min_periods=1).count()
    ).fillna(1).astype(int)

    # Time since last complaint in same district (hours)
    features["time_since_last"] = features.groupby("district")["timestamp"].diff().dt.total_seconds() / 3600.0
    features["time_since_last"] = features["time_since_last"].fillna(24.0)

    # Select final feature columns
    feature_cols = [
        "hour_of_day", "day_of_week", "amount_bracket",
        "crime_type_encoded", "state_encoded", "district_encoded",
        "mule_flag", "complaint_density_7d", "time_since_last",
        "lat", "lng", "amount_lost",
    ]

    logger.info("Feature extraction complete — %d features", len(feature_cols))
    return features, feature_cols
