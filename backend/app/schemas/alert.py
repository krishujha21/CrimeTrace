"""
CrimeTrace AI — Alert Schemas
Aligned with frontend dummyData shapes.
"""
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class AlertCreate(BaseModel):
    state: str
    district: str
    lat: float
    lng: float
    risk_score: float
    crime_type: str
    amount_at_risk: float
    predicted_window: Optional[str] = "Next 2-4 hrs"
    target_banks: Optional[List[str]] = None
    mule_accounts: int = 0
    recommendation: Optional[str] = None


class AlertResponse(BaseModel):
    id: str  # alert_id like ALT-XXXX
    timestamp: str
    state: str
    district: str
    lat: float
    lng: float
    risk_score: float
    severity: str
    crime_type: str
    amount_at_risk: float
    predicted_window: Optional[str] = None
    target_banks: Optional[List[str]] = None
    mule_accounts: int = 0
    status: str = "Active"
    blockchain_tx: Optional[str] = None
    recommendation: Optional[str] = None


class AlertResolveResponse(BaseModel):
    success: bool
    message: str
    tx_hash: Optional[str] = None


class AlertStatsResponse(BaseModel):
    total: int
    high_risk: int
    active: int
    resolved: int
    funds_frozen_lakh: float
