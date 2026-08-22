"""
CrimeTrace AI — FastAPI Application Entry Point
Owner: Backend Lead
Purpose: Startup events, database seeding, CORS config, and router mounting.
"""
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import init_db, SessionLocal
from app.api.routes import auth, heatmap, alerts, reports, audit, ml
from app.api.middleware import RequestLoggingMiddleware
from app.ml.dummy_data import load_into_db
from app.ml.hotspot_model import load_or_train
from app.services import alert_service

# Configure application logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

# Blockchain Initialization (NEVER CHANGE THIS LOGIC)
if settings.FABRIC_ENABLED:
    try:
        from app.blockchain.fabric_client import FabricClient
        blockchain = FabricClient()
        logger.info("Hyperledger Fabric connected")
    except Exception as e:
        logger.warning(f"Fabric unavailable ({e}) — falling back to MockBlockchain")
        from app.blockchain.mock_blockchain import MockBlockchain
        blockchain = MockBlockchain()
else:
    from app.blockchain.mock_blockchain import MockBlockchain
    blockchain = MockBlockchain()
    logger.info("Using MockBlockchain (FABRIC_ENABLED=false)")

# Inject blockchain instance into alert service
alert_service.set_blockchain(blockchain)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan manager handling app startup and shutdown events."""
    logger.info("Application starting up...")

    # 1. Initialize DB tables
    init_db()

    # 2. Seed dummy data if empty
    db = SessionLocal()
    try:
        seeded_count = load_into_db(db)
        if seeded_count > 0:
            logger.info("Seeded %d synthetic complaints", seeded_count)
    except Exception as e:
        logger.error("Failed to seed database: %s", e)
    finally:
        db.close()

    # 3. Train or load ML models
    try:
        logger.info("Loading or training ML models...")
        load_or_train()
    except Exception as e:
        logger.error("Failed to load or train ML models: %s", e)

    yield

    logger.info("Application shutting down...")


app = FastAPI(
    title="CrimeTrace AI Backend",
    description="Predictive cybercrime analytics and mule network tracking system for MHA / I4C",
    version="1.0.0",
    lifespan=lifespan,
)

# Custom request logging middleware
app.add_middleware(RequestLoggingMiddleware)

# CORS middleware (NEVER REMOVE)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routes
app.include_router(auth.router)
app.include_router(heatmap.router)
app.include_router(alerts.router)
app.include_router(reports.router)
app.include_router(audit.router)
app.include_router(ml.router)


@app.get("/")
def read_root():
    return {
        "status": "healthy",
        "service": "CrimeTrace AI Backend Engine",
        "blockchain": "FabricClient" if settings.FABRIC_ENABLED else "MockBlockchain",
    }
