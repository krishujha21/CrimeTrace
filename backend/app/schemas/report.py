"""
CrimeTrace AI — Report Schemas
"""
from pydantic import BaseModel
from typing import Optional, List


class ReportRequest(BaseModel):
    state: str
    date_from: str
    date_to: str


class ReportResponse(BaseModel):
    report_id: str
    state: str
    date_from: str
    date_to: str
    generated_at: str
    top_hotspots: List[str]
    total_predicted_withdrawals: int
    estimated_funds_at_risk_crores: float
    recommended_deployment_zones: List[str]
    mule_ring_signatures: Optional[List[str]] = None
    blockchain_tx: Optional[str] = None
