"""
CrimeTrace AI — Complaint Model
"""
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from sqlalchemy.sql import func
from app.core.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    complaint_id = Column(String(50), unique=True, nullable=False, index=True)
    timestamp = Column(DateTime(timezone=True), nullable=False)
    state = Column(String(100), nullable=False, index=True)
    district = Column(String(100), nullable=False, index=True)
    lat = Column(Float, nullable=False)
    lng = Column(Float, nullable=False)
    amount_lost = Column(Float, nullable=False)
    crime_type = Column(String(100), nullable=False)
    mule_account_flag = Column(Boolean, default=False)
    withdrawal_attempted = Column(Boolean, default=False)
    withdrawal_location_lat = Column(Float, nullable=True)
    withdrawal_location_lng = Column(Float, nullable=True)
    time_to_withdrawal_hours = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
