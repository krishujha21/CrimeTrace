"""
CrimeTrace AI — Complaint Schemas
"""
from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ComplaintBase(BaseModel):
    complaint_id: str
    timestamp: datetime
    state: str
    district: str
    lat: float
    lng: float
    amount_lost: float
    crime_type: str
    mule_account_flag: bool = False
    withdrawal_attempted: bool = False
    withdrawal_location_lat: Optional[float] = None
    withdrawal_location_lng: Optional[float] = None
    time_to_withdrawal_hours: Optional[float] = None


class ComplaintCreate(ComplaintBase):
    pass


class ComplaintResponse(ComplaintBase):
    id: int

    model_config = {"from_attributes": True}
