# CrimeTrace AI — Agent Rules & Instructions

> ⚠️ READ THIS ENTIRE FILE BEFORE TOUCHING ANY CODE.
> No AI agent, developer, or contributor may modify any file in this repository without following these rules. No exceptions.

---

## 0. First Thing You Do

Before writing a single line of code:

1. Read `docs/project.md` — understand what this project is and what it does
2. Read `docs/frontend.md` or `docs/backend.md` depending on what you are working on
3. Read this file (`docs/agent.md`) completely
4. Only then look at the code

If you have not read all three relevant files, you are not authorized to make changes.

---

## 1. Project Identity (Never Change These)

- Project name: **CrimeTrace AI**
- GitHub: https://github.com/krishujha21/CrimeTrace.git
- Frontend: https://crimetrace-phi.vercel.app
- Backend: https://crimetrace.onrender.com
- PS ID: 26184 | Theme: Blockchain & Cybersecurity | Org: MHA / I4C

These values are hardcoded across the codebase. Do not change them unless explicitly instructed by the project owner (Deshik Jha).

---

## 2. What You Are NOT Allowed To Do

- Do NOT delete any existing file without explicit instruction
- Do NOT rename folders or restructure the project layout
- Do NOT change the API base URLs (local: localhost:8000, prod: crimetrace.onrender.com)
- Do NOT change the frontend deployment URL (crimetrace-phi.vercel.app)
- Do NOT commit or expose `.env` files
- Do NOT remove the MockBlockchain fallback — it must always exist alongside FabricClient
- Do NOT remove the API fallback logic (local → prod → dummy data) in the frontend
- Do NOT change demo user credentials without updating both frontend and backend together
- Do NOT install new packages without updating requirements.txt (backend) or package.json (frontend)
- Do NOT push directly to `main` branch
- Do NOT rewrite working code — fix only what is broken

---

## 3. Branch Rules

- `main` — production only. Auto-deploys to Vercel + Render. Never push here directly.
- `dev` — integration branch. All features merge here first.
- Feature branches: `feature/[your-name]-[what-you-built]`
- Fix branches: `fix/[your-name]-[what-you-fixed]`

Always branch from `dev`, not `main`.

```
git checkout dev
git pull origin dev
git checkout -b feature/yourname-featurename
```

---

## 4. File Ownership — Do Not Touch Other People's Files

| Module | Owner |
|---|---|
| ML Pipeline (app/ml/) | ML team member |
| Blockchain Layer (app/blockchain/) | Blockchain team member |
| API Routes (app/api/routes/) | Backend team member |
| Docker / DevOps | DevOps team member |
| Frontend Heatmap + Dashboard | Frontend lead |
| Frontend Auth + Role System | Frontend lead |

If you need to change someone else's module, open a discussion first. Do not edit and push silently.

---

## 5. Code Style Rules

### Backend (Python)
- Use Python logging — never `print()` in production code
- No bare `except:` — always catch specific exceptions
- All route functions must have docstrings
- All env values come from `app/core/config.py` settings object — never `os.environ.get()` directly in routes
- Type hints on all function signatures

### Frontend (React)
- All API calls go through `src/config/api.js` → `apiCall()` — never raw axios
- No hardcoded URLs anywhere in components
- All pages must check role via `ProtectedRoute` before rendering
- Tailwind only — no inline styles, no separate CSS files
- Every component file has a comment at top: `// Owner: [name] | Last modified: [date]`

---

## 6. Environment Variables

- Never commit `.env` — use `.env.example` only
- If you add a new env variable:
  1. Add it to `.env.example` with a placeholder value
  2. Add it to `app/core/config.py` Settings class (backend) or document it (frontend)
  3. Add it to Render dashboard (backend) or Vercel dashboard (frontend) manually
  4. Tell the team what the variable is and what it does

---

## 7. Fallback Chain — Never Break This

### Frontend API fallback (must always work):
```
1. Try local backend (localhost:8000)
2. If fails → try prod backend (crimetrace.onrender.com)
3. If fails → load dummy data from src/utils/dummyData.js
4. Show appropriate toast at each fallback step
```

### Backend blockchain fallback (must always work):
```
1. If FABRIC_ENABLED=true → try FabricClient
2. If Fabric fails → fall back to MockBlockchain automatically
3. Log warning, never crash the app
```

### Backend ML fallback (must always work):
```
1. Try loading saved model from models/*.pkl
2. If not found → retrain on synthetic data
3. If training fails → return hardcoded dummy hotspot data
4. Never return 500 to frontend for ML failures
```

---

## 8. Before You Push

Run these checks. If any fail, fix before pushing:

### Backend
```bash
pytest tests/
```

### Frontend
```bash
npm run build
```
If build fails, do not push.

---

## 9. When You Add a New Feature

1. It must not break existing routes or components
2. Add it behind a feature flag if it is experimental
3. Update `docs/project.md` if the architecture changes
4. Update `docs/frontend.md` or `docs/backend.md` if the prompt needs updating
5. Write at least one test for backend additions

---

## 10. Dummy Data Is Sacred

`src/utils/dummyData.js` (frontend) and `app/ml/dummy_data.py` (backend) are the last line of defense when all APIs fail. These files must:
- Always load without errors
- Always return data in the exact same shape as the real API
- Never be deleted
- Never have real PII or sensitive data

---

## 11. Demo Credentials (SIH Presentation Use Only)

| Role | Email | Password |
|---|---|---|
| I4C Admin | admin@i4c.gov.in | admin123 |
| LEA Officer | officer@up.police.gov.in | lea123 |
| Bank Officer | nodal@sbi.co.in | bank123 |

These are hardcoded for SIH demo purposes. Do not remove them. Do not change them without updating both frontend and backend simultaneously.

---

## 12. If You Break Something

1. Do not panic and do not force-push
2. Revert your branch: `git revert HEAD`
3. Tell the team immediately
4. Fix on a new branch, get it reviewed, then merge

---

## 13. Summary Checklist Before Any Code Change

- [ ] Read project.md
- [ ] Read frontend.md or backend.md
- [ ] Read this file (agent.md)
- [ ] Branched from dev (not main)
- [ ] Not touching files outside my ownership
- [ ] Not hardcoding any URLs or secrets
- [ ] Fallback chain intact
- [ ] Tests pass
- [ ] Build passes
- [ ] .env not committed
