"""
CrimeTrace AI — Audit Log Model (DB-backed mirror of blockchain entries)
"""
from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.sql import func
from app.core.database import Base


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    tx_hash = Column(String(128), unique=True, nullable=False, index=True)
    action_type = Column(String(100), nullable=False)
    actor_role = Column(String(100), nullable=False)
    actor_email = Column(String(255), nullable=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    status = Column(String(50), default="committed")
    channel = Column(String(100), default="crimetrace-channel")
    payload_summary = Column(Text, nullable=True)
