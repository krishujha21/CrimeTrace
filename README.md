# CrimeTrace AI — Predictive Cybercrime Analytics System

> **Smart India Hackathon (SIH) 2026**
> **Problem Statement ID:** 26184
> **Theme:** Blockchain & Cybersecurity (MHA / Indian Cybercrime Coordination Centre — I4C)
> **Team Leader:** Deshik Jha

---

## 🌟 Overview

**CrimeTrace AI** is a state-of-the-art predictive cybercrime analytics platform engineered to help Law Enforcement Agencies (LEAs) and financial institutions in India preemptively track and block illicit financial transactions. By integrating geospatial machine learning, real-time alerting, and an immutable permissioned blockchain ledger, CrimeTrace AI enables rapid response within the critical "golden hour" of cyber fraud.

---

## 📸 Screenshots & Visual Walkthrough

### 1. Cyber-Themed Login Terminal
Secure entry gateway with **1-click Role Selectors** for I4C Administrators, LEA Officers, and Bank Nodal Officers.
![Login Terminal](screenshots/login.png)

### 2. Live Predictive Heatmap & Analytics Dashboard
A dark-mode geospatial dashboard rendering real-time ML-predicted withdrawal hotspots, current threat feeds, vulnerability stats, and comparative fund recovery metrics.
![Main Dashboard](screenshots/dashboard.png)

### 3. Real-Time Hotspot Threat Alerts
Paginated alert stream with state/severity filtering. Authorized officers can review anomalies and trigger debit freezes on suspicious mule account networks.
![Alert Feed](screenshots/alerts.png)

### 4. Automated Tactical Intel Dossiers
Generates instant, localized intelligence reports for targeted deployments, signed with blockchain verification hashes.
![Intel Report](screenshots/intel_report.png)

### 5. Blockchain Audit Ledger
A secure view of the Hyperledger Fabric immutable ledger logs tracking system audits, resolutions, and manual overrides.
![Blockchain Ledger](screenshots/audit_log.png)

---

## 🛠 Tech Stack

### Frontend (React + Vite)
- **Framework:** React 18, Vite 5, Tailwind CSS
- **Geospatial Mapping:** Leaflet.js + `leaflet.heat` for dynamic density overlays
- **Analytics Charts:** Recharts
- **State Management:** Zustand
- **Querying:** React Query & Axios
- **Notification Engine:** React Hot Toast

### Backend (Python + FastAPI)
- **API Engine:** Python 3.11, FastAPI
- **Database Layer:** SQLAlchemy 2.0 (PostgreSQL / TimescaleDB in Production; SQLite fallback in Dev)
- **Machine Learning:** XGBoost Classifier (withdrawal prediction), DBSCAN (spatial clustering), scikit-learn, GeoPandas, Pandas
- **Ledger Security:** Hyperledger Fabric SDK (transparent MockBlockchain fallback in Dev)
- **Authentication:** JWT (python-jose) + Role-Based Access Control (RBAC)
- **Background Tasks:** Celery + Redis

---

## 🚀 Setup & Installation

### Local Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install required libraries:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy the environment template and fill in your variables:
   ```bash
   cp .env.example .env
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

### Local Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template and adjust values:
   ```bash
   cp .env.example .env
   ```
4. Start the React/Vite development server:
   ```bash
   npm run dev
   ```

---

## 🐳 Docker Deployment (Production)

To spin up the entire production pipeline (FastAPI Engine, PostgreSQL Database, Redis broker, and Celery Worker):

```bash
cd backend
docker-compose -f docker/docker-compose.yml up --build -d
```

For hot-reloaded development containers:
```bash
docker-compose -f docker/docker-compose.yml -f docker/docker-compose.dev.yml up --build
```