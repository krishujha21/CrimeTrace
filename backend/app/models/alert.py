"""
CrimeTrace AI — Alert Model
"""
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, JSON
from sqlalchemy.sql import func
from app.core.database import Base


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    alert_id = Column(String(50), unique=True, nullable=False, index=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    state = Column(String(100), nullable=False, index=True)
    district = Column(String(100), nullable=False)
    lat = Column(Float, nullable=False)
    lng = Column(Float, nullable=False)
    risk_score = Column(Float, nullable=False)
    severity = Column(String(20), nullable=False)  # High | Medium | Low
    crime_type = Column(String(150), nullable=False)
    amount_at_risk = Column(Float, nullable=False)
    predicted_window = Column(String(100), nullable=True)
    target_banks = Column(JSON, nullable=True)  # list of bank names
    mule_accounts = Column(Integer, default=0)
    status = Column(String(20), default="Active", index=True)  # Active | Resolved
    blockchain_tx = Column(String(128), nullable=True)
    recommendation = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    resolved_at = Column(DateTime(timezone=True), nullable=True)
