"""
CrimeTrace AI — Database Engine & Session
Owner: Backend Lead | SQLAlchemy sync engine with get_db() dependency.
Uses SQLite for local dev, PostgreSQL for production.
"""
import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base, Session
from typing import Generator

from app.core.config import settings

logger = logging.getLogger(__name__)

# Build engine kwargs based on driver
connect_args = {}
if settings.is_sqlite:
    connect_args["check_same_thread"] = False

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    pool_pre_ping=True,
    echo=False,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency that yields a SQLAlchemy session and closes it after use."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    """Create all tables if they do not exist."""
    # Import all models so Base.metadata is populated
    import app.models.user  # noqa: F401
    import app.models.complaint  # noqa: F401
    import app.models.alert  # noqa: F401
    import app.models.audit_log  # noqa: F401

    Base.metadata.create_all(bind=engine)
    logger.info("Database tables initialized (create_all)")
