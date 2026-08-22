# CrimeTrace AI — Project Master Document

## Identity
- **Project Name:** CrimeTrace AI
- **Hackathon:** Smart India Hackathon 2026
- **PS ID:** 26184
- **PS Title:** Development of a Predictive Analytics Framework for Cybercrime Complaints to Forecast Likely Cash Withdrawal Locations in Advance
- **Organization:** Ministry of Home Affairs — I4C (Indian Cyber Crime Coordination Centre), CIS Division
- **Theme:** Blockchain & Cybersecurity
- **Category:** Software

## Live URLs
- **Frontend:** https://crimetrace-phi.vercel.app
- **Backend:** https://crimetrace.onrender.com
- **GitHub:** https://github.com/krishujha21/CrimeTrace.git

## Problem Being Solved
India receives ~8,000 cybercrime complaints daily on NCRP. ₹1.25 lakh crore was lost to digital fraud in 3 years. Recovery rate is only 4–10%. The system currently reacts to complaints — CrimeTrace AI predicts where stolen money will be withdrawn BEFORE it happens, enabling proactive LEA deployment and bank-level fund freezing.

## Key Stats (Use in presentation and UI)
- 8,000 complaints/day on NCRP
- ₹10,319 crore lost in 2023 alone
- 82 lakh total complaints filed till Nov 2025
- Only 1.84 lakh converted to FIR
- Only 4% recovery rate (Bengaluru 2025 data)
- Reporting within 6 hours → 70–75% money blockable
- 795 banks/FIs already linked to I4C
- If recovery improves 9% → 25% = ₹2,500+ crore saved annually

## Government Agenda Alignment
| Initiative | Alignment |
|---|---|
| CFCFRMS (I4C) | Adds predictive layer for faster fund freeze |
| Samanvaya Platform | Blockchain-verified intel sharing |
| Suspect Registry (I4C) | ML risk scores feed into Suspect Registry |
| CFMC | Alert system plugs into bank-police coordination |
| S4C Dashboard (Feb 2026) | Our heatmap is the predictive layer S4C needs |
| Cyber Commandos Program | LEA interface gives Commandos field deployment data |
| Digital India | Strengthens digital financial trust |
| NCSF | Proactive threat intelligence = prevention-first |

## System Architecture
```
NCRP Complaint Data (synthetic for demo)
        ↓
Data Ingestion Pipeline (FastAPI + PostgreSQL + TimescaleDB)
        ↓
ML Prediction Engine (XGBoost + DBSCAN + GeoPandas)
        ↓
Risk Score + Predicted Hotspot Location
        ↓
Blockchain Audit Log (Hyperledger Fabric / MockBlockchain)
        ↓
Alert System (Email/Webhook) + Live Heatmap Dashboard (React + Leaflet)
        ↓
LEA Officers / Bank Nodal Officers / I4C Admin
```

## User Roles
| Role | Access | Demo Credentials |
|---|---|---|
| I4C Admin | All pages | admin@i4c.gov.in / admin123 |
| LEA Officer | Alerts, Intel Report | officer@up.police.gov.in / lea123 |
| Bank Officer | Alerts only | nodal@sbi.co.in / bank123 |

## Tech Stack

### Frontend
- React 18 (Vite)
- Tailwind CSS
- React Router v6
- Leaflet.js + react-leaflet
- Axios + React Query
- Zustand
- Recharts
- React Hot Toast
- Lucide React

### Backend
- Python 3.11 + FastAPI
- PostgreSQL + TimescaleDB
- SQLAlchemy + Alembic
- XGBoost + scikit-learn + GeoPandas
- Hyperledger Fabric (MockBlockchain in dev)
- JWT Auth (python-jose)
- Celery + Redis
- Docker + Docker Compose

## ML Models
1. **DBSCAN** — Geographic hotspot clustering on (lat, lng, amount_lost)
2. **XGBoost Classifier** — Predicts withdrawal_attempted + predicted withdrawal district

## Blockchain Strategy
- **Dev/Demo:** MockBlockchain (in-memory, same interface as Fabric)
- **Production:** Hyperledger Fabric (permissioned, one channel per state LEA + I4C as orderer)
- Smart contract auto-triggers fund-freeze API when risk_score > 0.8
- Every alert, report, and resolution is logged on-chain with tx_hash

## Deployment Setup
| Service | Platform | Notes |
|---|---|---|
| Frontend | Vercel | Auto-deploy from /frontend, VITE_ENV=production |
| Backend API | Render | uvicorn, APP_ENV=production |
| Database | Render PostgreSQL | Free tier, connection via DATABASE_URL |
| Redis | Render Redis | Free tier, connection via REDIS_URL |
| Local Dev | Docker Compose | docker-compose.dev.yml override |

## Folder Structure
```
CrimeTrace/
  frontend/         ← React app (deployed to Vercel)
  backend/          ← FastAPI app (deployed to Render)
  docs/
    project.md      ← THIS FILE
    frontend.md     ← Frontend master prompt
    backend.md      ← Backend master prompt
    agent.md        ← AI agent rules (READ BEFORE TOUCHING CODE)
  .gitignore
  README.md
```

## Environment Variables

### Frontend (.env)
```
VITE_API_URL_LOCAL=http://localhost:8000
VITE_API_URL_PROD=https://crimetrace.onrender.com
VITE_ENV=development
```

### Backend (.env)
```
APP_ENV=development
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
DATABASE_URL=postgresql://user:password@localhost:5432/crimetrace
REDIS_URL=redis://localhost:6379
FABRIC_ENABLED=false
SMTP_EMAIL=
SMTP_PASSWORD=
ALERT_WEBHOOK_URL=
FRONTEND_URL=https://crimetrace-phi.vercel.app
```

## References
- I4C Director, 2024 — cybercrime.gov.in
- MHA / HM Amit Shah, Feb 2026 — newsonair.gov.in
- Haryana DGP Statement — tribuneindia.com
- Bengaluru Cybercrime Data 2025 — deccanherald.com
- NCRB Cybercrime Report 2023 — ncrb.gov.in
- Hyperledger Fabric Docs — hyperledger-fabric.readthedocs.io
- XGBoost: Chen & Guestrin, KDD 2016
- DBSCAN: Ester et al., KDD 1996
- Samanvaya + CFMC Launch Sept 2024 — newsonair.gov.in
- S4C Dashboard Launch Feb 2026 — newsonair.gov.in
