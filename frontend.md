# CrimeTrace AI — Frontend Master Prompt

> Before starting: Read `docs/agent.md` completely. No exceptions.

---

## Your Role
You are an expert React developer building the frontend for CrimeTrace AI — a predictive cybercrime analytics dashboard for India's I4C / MHA (SIH 2026, PS 26184).

---

## Project Context
- Live URL: https://crimetrace-phi.vercel.app
- Backend URL (prod): https://crimetrace.onrender.com
- Backend URL (local): http://localhost:8000
- GitHub: https://github.com/krishujha21/CrimeTrace.git
- Purpose: Show predicted cash withdrawal hotspots on a live heatmap, alert LEAs and banks before fraud money is withdrawn

---

## Tech Stack (Do not substitute)
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Leaflet.js + react-leaflet (heatmap map)
- Axios + React Query
- Zustand (auth state)
- Recharts (charts)
- React Hot Toast (notifications)
- Lucide React (icons)

---

## Environment Variables
Create `.env.example`:
```
VITE_API_URL_LOCAL=http://localhost:8000
VITE_API_URL_PROD=https://crimetrace.onrender.com
VITE_ENV=development
```
- On Vercel: VITE_ENV=production, VITE_API_URL_PROD=https://crimetrace.onrender.com
- Never commit `.env`

---

## API Fallback Logic — NEVER REMOVE THIS

Create `src/config/api.js`:

```javascript
// Owner: Frontend Lead | Do not edit without branching first
import axios from 'axios'
import toast from 'react-hot-toast'
import { getDummyData } from '../utils/dummyData'

const LOCAL = import.meta.env.VITE_API_URL_LOCAL
const PROD = import.meta.env.VITE_API_URL_PROD
const isDev = import.meta.env.VITE_ENV === 'development'

const localClient = axios.create({ baseURL: LOCAL, timeout: 3000 })
const prodClient = axios.create({ baseURL: PROD, timeout: 10000 })

// Attach JWT token to every request
const attachToken = (client) => {
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('ct_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })
}
attachToken(localClient)
attachToken(prodClient)

export async function apiCall(method, endpoint, data = null) {
  const config = { method, url: endpoint, data }

  if (isDev) {
    try {
      const res = await localClient(config)
      return res.data
    } catch {
      try {
        toast('Local server unavailable — using production backup', { icon: '⚠️' })
        const res = await prodClient(config)
        return res.data
      } catch {
        toast.error('All servers unavailable — showing demo data')
        return getDummyData(endpoint)
      }
    }
  }

  try {
    const res = await prodClient(config)
    return res.data
  } catch {
    toast.error('Server unavailable — showing demo data')
    return getDummyData(endpoint)
  }
}
```

All hooks must use `apiCall()` — never raw axios in components or pages.

---

## Folder Structure (Exact — do not change)
```
frontend/
  public/
  src/
    assets/
    components/
      common/
        Navbar.jsx
        Sidebar.jsx
        Loader.jsx
        ProtectedRoute.jsx
        RoleBadge.jsx
      dashboard/
        HeatmapPanel.jsx
        AlertFeed.jsx
        StatCards.jsx
        RiskTable.jsx
      charts/
        ComplaintTrendChart.jsx
        HotspotBarChart.jsx
        RecoveryRateChart.jsx
    pages/
      Login.jsx
      Dashboard.jsx
      Alerts.jsx
      IntelReport.jsx
      AuditLog.jsx
      TeamView.jsx
      NotFound.jsx
    config/
      api.js
      roles.js
    hooks/
      useAlerts.js
      useHeatmap.js
      useAuth.js
    store/
      authStore.js
      alertStore.js
    utils/
      formatters.js
      riskColor.js
      dummyData.js
    App.jsx
    main.jsx
  .env.example
  .gitignore
  package.json
  vite.config.js
  tailwind.config.js
  CONTRIBUTING.md
```

---

## Role System

`src/config/roles.js`:
```javascript
export const ROLES = {
  ADMIN: 'admin',   // I4C Admin — all pages
  LEA: 'lea',       // State LEA Officer — Alerts, IntelReport
  BANK: 'bank'      // Bank Officer — Alerts only
}

export const ROUTE_ACCESS = {
  '/dashboard': ['admin'],
  '/alerts': ['admin', 'lea', 'bank'],
  '/intel': ['admin', 'lea'],
  '/audit': ['admin'],
  '/team': ['admin']
}
```

`ProtectedRoute.jsx` — reads role from Zustand authStore, redirects to /login if unauthorized.

---

## Zustand Auth Store

`src/store/authStore.js`:
- State: `{ user, token, role, isAuthenticated }`
- Actions: `login(userData, token)`, `logout()`
- On login: store token in localStorage as `ct_token`
- On logout: clear localStorage

---

## Pages

### Login.jsx
- Dark themed form: email + password
- Role selector dropdown for demo: I4C Admin / LEA Officer / Bank Officer
- POST /api/auth/login via apiCall()
- On success: store token + role in authStore → redirect by role
- Demo credentials shown as helper text below form

### Dashboard.jsx (admin only)
- Full-width Leaflet map with heatmap layer (leaflet.heat plugin)
- Heatmap data: GET /api/heatmap/live → [{lat, lng, intensity}]
- Auto-refresh every 30 seconds using setInterval
- Top row StatCards:
  - Total complaints today
  - Active hotspots
  - Alerts fired today
  - Funds frozen (₹ crore)
- Right panel: AlertFeed — latest 10 alerts, color-coded by risk score
- Bottom: RiskTable — top 10 locations, columns: District, State, Risk Score, Crime Type, Predicted Window, Status

### Alerts.jsx (all roles)
- Filters: State dropdown, Severity (High/Medium/Low), Status (Active/Resolved), Date range
- GET /api/alerts with query params
- Each alert card:
  - Alert ID, Location, Risk Score (color: red>0.8, orange>0.6, green<0.6)
  - Crime Type, Predicted withdrawal window
  - Status badge
  - "Mark Resolved" button (admin + lea only) → PATCH /api/alerts/{id}/resolve
- Pagination: 20 per page

### IntelReport.jsx (admin + lea)
- Form: State selector + date range
- POST /api/reports/generate
- Show result as structured card:
  - Top hotspot districts
  - Total predicted withdrawals
  - Recommended deployment zones
  - Blockchain tx_hash of report

### AuditLog.jsx (admin only)
- Table: Tx Hash, Action Type, Actor Role, Timestamp, Status
- GET /api/audit/logs
- "View on Chain" button → modal showing full tx details
- Paginated

### TeamView.jsx (admin only)
- Static page: Team name, PS ID 26184, member list, tech stack, SIH 2026 branding

### NotFound.jsx
- 404 page with back-to-home button

---

## Dummy Data — NEVER DELETE

`src/utils/dummyData.js`:
- 20 fake hotspot locations across India with real lat/lng per state
- 15 fake alerts across UP, Bihar, Delhi, Maharashtra, Jharkhand
- Stat card numbers matching SIH presentation:
  - Total complaints today: 8247
  - Active hotspots: 34
  - Alerts fired today: 12
  - Funds frozen: ₹47.3 crore
- getDummyData(endpoint) function that returns correct dummy shape for each endpoint

---

## Design System
- Background: slate-900
- Card background: slate-800
- Primary accent: indigo-500
- High risk: red-500
- Medium risk: orange-400
- Low risk: green-400
- Text: white / slate-300
- All styling via Tailwind — no inline styles, no separate CSS files
- Font: Inter (Google Fonts)

---

## CONTRIBUTING.md Content
```
# Contributing to CrimeTrace AI Frontend

READ docs/agent.md BEFORE ANYTHING ELSE.

Branch naming:
- feature/[your-name]-[feature]
- fix/[your-name]-[bug]

Rules:
- Never push to main
- Always branch from dev
- All API calls through apiCall() in src/config/api.js
- No hardcoded URLs
- Run npm run build before pushing — if it fails, do not push
- .env is never committed
```

---

## .gitignore
```
node_modules/
.env
dist/
.DS_Store
*.local
```

---

## Deployment (Vercel)
- Connect GitHub repo → select /frontend as root directory
- Framework: Vite
- Build command: npm run build
- Output directory: dist
- Environment variables in Vercel dashboard:
  - VITE_API_URL_PROD = https://crimetrace.onrender.com
  - VITE_ENV = production
- Auto-deploys on push to main
