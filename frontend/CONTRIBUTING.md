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
