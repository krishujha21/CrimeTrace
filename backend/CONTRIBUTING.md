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
