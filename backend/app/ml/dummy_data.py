"""
CrimeTrace AI — Synthetic Complaint Data Generator
Owner: ML Team | Generates 10,000 realistic complaint records for training & demo.
NEVER DELETE — this is the last-line-of-defense data source.
"""
import logging
import os
import random
from datetime import datetime, timedelta, timezone
from typing import List, Dict, Any

import numpy as np
import pandas as pd

logger = logging.getLogger(__name__)

# Realistic lat/lng centers per state
STATE_GEO: Dict[str, Dict[str, Any]] = {
    "Uttar Pradesh": {
        "districts": ["Lucknow", "Kanpur Nagar", "Agra", "Varanasi", "Noida", "Ghaziabad", "Prayagraj", "Meerut"],
        "center": (26.85, 80.95), "spread": 1.8,
    },
    "Bihar": {
        "districts": ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga"],
        "center": (25.60, 85.14), "spread": 1.2,
    },
    "Jharkhand": {
        "districts": ["Deoghar", "Giridih", "Ranchi", "Jamshedpur", "Dhanbad", "Jamtara"],
        "center": (23.80, 86.20), "spread": 1.0,
    },
    "Rajasthan": {
        "districts": ["Jaipur", "Alwar", "Bharatpur", "Jodhpur", "Udaipur"],
        "center": (26.90, 75.80), "spread": 1.5,
    },
    "Delhi": {
        "districts": ["Central Delhi", "Rohini", "Dwarka", "Shahdara", "Saket"],
        "center": (28.65, 77.20), "spread": 0.15,
    },
    "Maharashtra": {
        "districts": ["Mumbai Suburban", "Pune", "Nashik", "Thane", "Nagpur"],
        "center": (19.08, 72.88), "spread": 1.8,
    },
    "Karnataka": {
        "districts": ["Bengaluru Urban", "Mysuru", "Hubli-Dharwad", "Mangaluru"],
        "center": (12.97, 77.59), "spread": 1.5,
    },
    "West Bengal": {
        "districts": ["Kolkata", "Howrah", "Siliguri", "Asansol"],
        "center": (22.57, 88.36), "spread": 1.2,
    },
}

CRIME_TYPES: List[str] = [
    "investment_fraud",
    "digital_arrest",
    "job_fraud",
    "kyc_fraud",
    "otp_fraud",
]

CRIME_TYPE_DISPLAY: Dict[str, str] = {
    "investment_fraud": "Investment Fraud",
    "digital_arrest": "Digital Arrest Scam",
    "job_fraud": "Job Offer Fraud",
    "kyc_fraud": "KYC Update Mule Ring",
    "otp_fraud": "OTP / SIM Swap",
}


def generate_synthetic_data(n_records: int = 10000) -> pd.DataFrame:
    """
    Generate n_records synthetic cybercrime complaint records with realistic
    geographic distribution per state and realistic crime patterns.
    """
    logger.info("Generating %d synthetic complaint records...", n_records)
    rng = np.random.default_rng(seed=26184)  # SIH PS ID as seed for reproducibility
    random.seed(26184)

    records: List[Dict[str, Any]] = []
    states = list(STATE_GEO.keys())
    base_time = datetime.now(timezone.utc) - timedelta(days=30)

    for i in range(n_records):
        state = rng.choice(states, p=[0.22, 0.15, 0.14, 0.10, 0.12, 0.12, 0.08, 0.07])
        geo = STATE_GEO[state]
        district = random.choice(geo["districts"])
        center_lat, center_lng = geo["center"]
        spread = geo["spread"]

        lat = round(center_lat + rng.normal(0, spread * 0.3), 4)
        lng = round(center_lng + rng.normal(0, spread * 0.3), 4)

        crime_type = random.choice(CRIME_TYPES)

        # Amount follows log-normal distribution (₹5,000 to ₹50,00,000)
        amount_lost = round(float(rng.lognormal(mean=11.5, sigma=1.2)), 2)
        amount_lost = max(5000, min(amount_lost, 50000000))

        # Mule flag more likely for digital_arrest and kyc_fraud
        mule_prob = 0.6 if crime_type in ("digital_arrest", "kyc_fraud") else 0.2
        mule_account_flag = bool(rng.random() < mule_prob)

        # ~40% have attempted withdrawal
        withdrawal_attempted = bool(rng.random() < 0.40)

        withdrawal_lat = None
        withdrawal_lng = None
        time_to_withdrawal = None
        if withdrawal_attempted:
            # Withdrawal location slightly offset from complaint location
            withdrawal_lat = round(lat + rng.normal(0, 0.5), 4)
            withdrawal_lng = round(lng + rng.normal(0, 0.5), 4)
            time_to_withdrawal = round(float(rng.exponential(scale=4.0)), 1)
            time_to_withdrawal = max(0.5, min(time_to_withdrawal, 48.0))

        timestamp = base_time + timedelta(
            hours=float(rng.uniform(0, 30 * 24)),
        )

        records.append({
            "complaint_id": f"NCRP-{2026}{i+1:06d}",
            "timestamp": timestamp.isoformat(),
            "state": state,
            "district": district,
            "lat": lat,
            "lng": lng,
            "amount_lost": amount_lost,
            "crime_type": crime_type,
            "mule_account_flag": mule_account_flag,
            "withdrawal_attempted": withdrawal_attempted,
            "withdrawal_location_lat": withdrawal_lat,
            "withdrawal_location_lng": withdrawal_lng,
            "time_to_withdrawal_hours": time_to_withdrawal,
        })

    df = pd.DataFrame(records)
    logger.info("Generated %d synthetic records across %d states", len(df), len(states))
    return df


def save_to_csv(df: pd.DataFrame, path: str = "data/synthetic_complaints.csv") -> str:
    """Save DataFrame to CSV. Creates directory if needed."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    df.to_csv(path, index=False)
    logger.info("Saved synthetic data to %s", path)
    return path


def load_into_db(session: Any) -> int:
    """
    Bulk-insert synthetic complaints into the DB if the complaints table is empty.
    Returns the number of records inserted.
    """
    from app.models.complaint import Complaint

    existing_count = session.query(Complaint).count()
    if existing_count > 0:
        logger.info("Complaints table has %d records — skipping seed", existing_count)
        return 0

    df = generate_synthetic_data()
    save_to_csv(df)

    records = df.to_dict("records")
    complaints = []
    for rec in records:
        complaints.append(Complaint(
            complaint_id=rec["complaint_id"],
            timestamp=rec["timestamp"],
            state=rec["state"],
            district=rec["district"],
            lat=rec["lat"],
            lng=rec["lng"],
            amount_lost=rec["amount_lost"],
            crime_type=rec["crime_type"],
            mule_account_flag=rec["mule_account_flag"],
            withdrawal_attempted=rec["withdrawal_attempted"],
            withdrawal_location_lat=rec["withdrawal_location_lat"],
            withdrawal_location_lng=rec["withdrawal_location_lng"],
            time_to_withdrawal_hours=rec["time_to_withdrawal_hours"],
        ))

    session.bulk_save_objects(complaints)
    session.commit()
    logger.info("Seeded %d synthetic complaints into the database", len(complaints))
    return len(complaints)
