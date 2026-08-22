# CrimeTrace AI — Backend Master Prompt

> Before starting: Read `docs/agent.md` completely. No exceptions.

---

## Your Role
You are an expert Python/FastAPI developer and ML engineer building the backend for CrimeTrace AI — a predictive cybercrime analytics system for India's I4C / MHA (SIH 2026, PS 26184).

---

## Project Context
- Backend live URL: https://crimetrace.onrender.com
- Frontend URL: https://crimetrace-phi.vercel.app
- GitHub: https://github.com/krishujha21/CrimeTrace.git
- Purpose: Ingest complaint data, run ML prediction, log to blockchain, serve alerts to LEA + banks

---

## Tech Stack (Do not substitute)
- Python 3.11 + FastAPI
- PostgreSQL + TimescaleDB
- SQLAlchemy 2.0 + Alembic
- XGBoost + scikit-learn + GeoPandas
- Hyperledger Fabric Python SDK (MockBlockchain in dev)
- JWT Auth via python-jose
- Celery + Redis (background alert tasks)
- Docker + Docker Compose

---

## Environment Variables
`.env.example`:
```
APP_ENV=development
SECRET_KEY=change-this-to-a-random-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

DATABASE_URL=postgresql://user:password@localhost:5432/crimetrace
REDIS_URL=redis://localhost:6379

FABRIC_ENABLED=false
FABRIC_CHANNEL=crimetrace-channel
FABRIC_CHAINCODE=crimetrace-cc

SMTP_EMAIL=
SMTP_PASSWORD=
ALERT_WEBHOOK_URL=

FRONTEND_URL=https://crimetrace-phi.vercel.app
```
Never commit `.env`. All values read from `app/core/config.py` Settings object only.

---

## Folder Structure (Exact — do not change)
```
backend/
  app/
    api/
      routes/
        auth.py
        heatmap.py
        alerts.py
        reports.py
        audit.py
        ml.py
      dependencies.py
      middleware.py
    core/
      config.py
      security.py
      database.py
    models/
      user.py
      complaint.py
      alert.py
      audit_log.py
    schemas/
      user.py
      complaint.py
      alert.py
      report.py
    ml/
      pipeline.py
      hotspot_model.py
      feature_engineering.py
      dummy_data.py
    blockchain/
      fabric_client.py
      mock_blockchain.py
    services/
      alert_service.py
      report_service.py
      notification_service.py
    tasks/
      celery_app.py
      alert_tasks.py
      ml_tasks.py
    main.py
  tests/
    test_auth.py
    test_alerts.py
    test_ml.py
  docker/
    Dockerfile
    docker-compose.yml
    docker-compose.dev.yml
  models/          ← saved .pkl files (gitignored)
  requirements.txt
  requirements-dev.txt
  alembic.ini
  .env.example
  .gitignore
  CONTRIBUTING.md
```

---

## app/core/config.py
- Pydantic BaseSettings class
- All env vars defined with types and defaults
- `is_dev` property: returns True if APP_ENV == "development"
- `env_file = ".env"`, `extra = "ignore"`

## app/core/database.py
- SQLAlchemy async engine using DATABASE_URL from settings
- `get_db()` dependency for FastAPI routes
- On startup: create all tables if not exist

## app/core/security.py
- `create_access_token(data, expires_delta)` — returns signed JWT
- `verify_token(token)` — returns payload or raises 401
- `hash_password(password)` — bcrypt
- `verify_password(plain, hashed)` — bcrypt

---

## API Routes

### /api/auth
- `POST /login`
  - Body: `{ email, password }`
  - 3 hardcoded demo users (never remove):
    - admin@i4c.gov.in / admin123 → role: admin
    - officer@up.police.gov.in / lea123 → role: lea
    - nodal@sbi.co.in / bank123 → role: bank
  - Returns: `{ access_token, token_type, role, user }`
- `GET /me` — returns current user from JWT (protected)

### /api/heatmap
- `GET /live`
  - Runs ML pipeline on latest 500 complaints from DB
  - Cache result in Redis for 30 seconds
  - If ML fails → return dummy hotspot data (never return 500)
  - Returns: `[{ lat, lng, intensity, district, state, risk_score }]`
- `GET /history?days=7`
  - Historical aggregated hotspot data per day
  - For trend charts

### /api/alerts
- `GET /` — paginated, filterable by state/severity/status/date_range
- `GET /{alert_id}` — single alert with full details
- `POST /` — create alert (admin only)
  - Save to DB → log to blockchain → if risk_score > 0.8 trigger Celery notification task
  - Return alert with tx_hash
- `PATCH /{alert_id}/resolve` — mark resolved (admin + lea)
  - Update DB → log resolution to blockchain
- `GET /stats` — today's counts: total, high risk, resolved, funds_frozen

### /api/reports
- `POST /generate`
  - Body: `{ state, date_from, date_to }`
  - Run aggregation query on complaints
  - Generate structured intel report dict
  - Log to blockchain → return report + tx_hash

### /api/audit
- `GET /logs?page=1&limit=20` — paginated audit log from blockchain
- `GET /logs/{tx_hash}` — single transaction detail

### /api/ml (admin only)
- `POST /retrain` — retrain ML model on latest data, save new pkl

---

## ML Pipeline

### app/ml/dummy_data.py
Generate 10,000 synthetic complaint records on module import:
```
Fields: complaint_id, timestamp, state, district, lat, lng,
        amount_lost, crime_type, mule_account_flag,
        withdrawal_attempted, withdrawal_location_lat,
        withdrawal_location_lng, time_to_withdrawal_hours
```
- Crime types: investment_fraud, digital_arrest, job_fraud, kyc_fraud, otp_fraud
- States: UP, Bihar, Jharkhand, Rajasthan, Delhi, Maharashtra, Karnataka, WB
- Lat/lng realistic per state
- withdrawal_attempted = True for ~40% of records
- Save to CSV at `data/synthetic_complaints.csv`
- Load into DB on app startup if complaints table is empty

### app/ml/feature_engineering.py
Features to extract:
- hour_of_day, day_of_week
- amount_bracket (0-10k / 10k-1L / 1L-10L / 10L+)
- crime_type_encoded, state_encoded, district_encoded
- mule_account_flag
- complaint_density_7d (complaints in same district last 7 days)
- time_since_last_complaint_in_district

### app/ml/hotspot_model.py
Two models:
1. **DBSCAN** — cluster on (lat, lng, amount_lost normalized) → hotspot cluster IDs
2. **XGBoost Classifier** — predict withdrawal_attempted (0/1) + predicted withdrawal district

Training:
- Train on dummy data
- Save to `models/hotspot_model.pkl` and `models/dbscan_model.pkl`
- `load_or_train()` — loads pkl if exists, trains if not

### app/ml/pipeline.py
- `get_live_heatmap()` — pulls latest 500 complaints → runs feature engineering → runs both models → returns heatmap list
- If any step fails → log error → return `DUMMY_HOTSPOTS` fallback list (hardcoded 10 locations)
- Never raise exception to the caller

---

## Blockchain Layer — NEVER REMOVE EITHER CLASS

### app/blockchain/mock_blockchain.py
```python
class MockBlockchain:
    def __init__(self):
        self.ledger = []

    def log_action(self, action_type: str, actor: str, data: dict) -> str:
        entry = {
            "tx_hash": self._generate_hash(),
            "action_type": action_type,
            "actor": actor,
            "data": data,
            "timestamp": datetime.utcnow().isoformat(),
            "status": "committed"
        }
        self.ledger.append(entry)
        return entry["tx_hash"]

    def get_logs(self, page: int, limit: int) -> list:
        start = max(0, len(self.ledger) - page * limit)
        return list(reversed(self.ledger[start:start + limit]))

    def get_by_hash(self, tx_hash: str) -> dict | None:
        return next((e for e in self.ledger if e["tx_hash"] == tx_hash), None)

    def _generate_hash(self) -> str:
        import hashlib, uuid
        return hashlib.sha256(str(uuid.uuid4()).encode()).hexdigest()[:64]
```

### app/blockchain/fabric_client.py
- Same interface as MockBlockchain (log_action, get_logs, get_by_hash)
- Wraps Hyperledger Fabric Python SDK
- If SDK import fails → raise ImportError with clear message

### app/main.py blockchain initialization (NEVER CHANGE THIS LOGIC):
```python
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
```

---

## Alert System

### app/services/alert_service.py
`create_alert(db, complaint_data, risk_score, predicted_location)`:
1. Save Alert record to PostgreSQL
2. `blockchain.log_action("ALERT_CREATED", actor_role, alert_dict)` → get tx_hash
3. Update alert.tx_hash in DB
4. If risk_score > 0.8 → `send_alert_notifications.delay(alert_id)` (Celery)
5. Return alert with tx_hash

### app/services/notification_service.py
`send_email_alert(alert_data)`:
- Gmail SMTP using SMTP_EMAIL + SMTP_PASSWORD from settings
- If SMTP_EMAIL not set → logger.info("Email not configured — skipping") — never crash

`send_webhook_alert(alert_data)`:
- POST to ALERT_WEBHOOK_URL if set
- Skip silently if not set

---

## Celery Setup

### app/tasks/celery_app.py
- Broker: REDIS_URL from settings
- Backend: REDIS_URL from settings

### app/tasks/alert_tasks.py
- `send_alert_notifications(alert_id)` task:
  - Load alert from DB
  - Call notification_service.send_email_alert()
  - Call notification_service.send_webhook_alert()
  - Log result

---

## CORS
In `app/main.py`:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Docker

### docker/docker-compose.yml (production)
Services:
- `api`: FastAPI, port 8000, depends_on db + redis
- `db`: postgres:15 with TimescaleDB, port 5432, volume for persistence
- `redis`: redis:7-alpine, port 6379
- `worker`: Celery worker, same image as api

### docker/docker-compose.dev.yml (dev override)
- Mount `./app` as volume for hot reload
- Add `pgadmin` service on port 5050
- Set APP_ENV=development

Run dev: `docker-compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up`
Run prod: `docker-compose -f docker/docker-compose.yml up -d`

---

## Testing

### tests/test_auth.py
- Login with all 3 demo credentials → assert 200 + token returned
- Login with wrong password → assert 401
- GET /me with valid token → assert user returned
- GET /me without token → assert 401

### tests/test_alerts.py
- GET /alerts → assert 200 + list returned
- POST /alerts (admin token) → assert 201 + tx_hash in response
- PATCH /alerts/{id}/resolve (lea token) → assert 200
- GET /alerts (bank token) → assert 200
- POST /alerts (bank token) → assert 403

### tests/test_ml.py
- pipeline.get_live_heatmap() → assert list returned, len > 0
- Each item has lat, lng, intensity, risk_score
- pipeline never raises exception (test with broken DB)

---

## Code Rules
- Use Python `logging` module — never `print()`
- No bare `except:` — always `except SpecificError as e:`
- All route functions have docstrings
- Type hints on all function signatures
- All settings from `app/core/config.py` — never `os.environ.get()` in routes

---

## .gitignore
```
__pycache__/
*.pyc
.env
models/*.pkl
data/
*.egg-info/
.pytest_cache/
venv/
.venv/
```

---

## Render Deployment
- New Web Service → Python → connect GitHub /backend folder
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Env vars in Render dashboard (copy from .env.example, fill real values)
- APP_ENV=production
- PostgreSQL: Render managed Postgres → paste as DATABASE_URL
- Redis: Render managed Redis → paste as REDIS_URL
- FABRIC_ENABLED=false for SIH demo

---

## CONTRIBUTING.md Content
```
# Contributing to CrimeTrace AI Backend

READ docs/agent.md BEFORE ANYTHING ELSE.

Branch naming:
- feature/[your-name]-[feature]
- fix/[your-name]-[bug]

Rules:
- Never push to main
- Always branch from dev
- All settings from app/core/config.py — never os.environ directly
- Run pytest before pushing — if tests fail, do not push
- .env is never committed
- Never remove MockBlockchain or ML dummy data fallback
```
