# SmartTwin: project context for Claude Code

AI-driven digital twin for small businesses (cafes/restaurants first). It forecasts demand, simulates operations,
optimizes staffing and shows plain-language insights. College project (KTU CSD415), group 10.
Requirements live in `docs/SmartTwin_SRS_v2.pdf` (REQ-xx IDs). Cite REQ IDs in commits and PRs.

## Stack
- Frontend: React + TypeScript + Vite, TanStack Query, Plotly.js (`frontend/`)
- Backend: FastAPI + Pydantic + SQLAlchemy 2 + Alembic (`backend/`)
- DB: PostgreSQL 16 via docker compose (Supabase is a later, optional phase; see TBD-009)
- ML: pandas, scikit-learn (Random Forest + transfer learning), SimPy, Optuna, DistilBERT (HF Transformers)

## Layout
- `backend/app/` api routes, models, schemas, services; `backend/app/ml/` forecast, sim, optimizer, sentiment
- `frontend/src/` pages, components, api client
- `data/` synthetic generator + CSVs; `data/external/` real datasets (git-ignored)
- `docs/` SRS, workflow, playbook, progress

## Commands
- `make up` start Postgres; `make data` regenerate synthetic data; `make test-data`
- Backend: `cd backend && pytest -q`; run: `uvicorn app.main:app --reload`
- Frontend: `cd frontend && npm run dev`; check: `npm run build`

## Rules
1. Work in small slices. Plan first, wait for approval, then implement one slice only.
2. Write tests first for the simulation and optimizer. Forecast code must report MAE, RMSE, R2.
3. Never invent numbers. Synthetic data must be labelled synthetic everywhere it is shown.
4. No auth, Redis, SSE or PDF reports until the phase that asks for them. Keep a single role at first.
5. Secrets only in `.env` (git-ignored). Never commit it. Only the Supabase anon key may reach frontend code.
6. Use type hints, Pydantic schemas for every API body, and Alembic for every schema change.
7. Fixed random seeds for anything stochastic so results reproduce.
8. Do not add dependencies without saying why.
9. Commit per slice: `feat(forecast): add RF baseline (REQ-9, REQ-13)`. Branch per task, never push to main.

## Definition of done
Tests pass, the command to see it work is in the PR, `docs/PROGRESS.md` updated, no stray files.
