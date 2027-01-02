# SmartTwin progress: 30% review

**Data:** all project data will be synthetic and labelled as such. No data has been generated yet.

## Done (built and tested on Windows)
- Backend: FastAPI `GET /health` returns `{"status":"ok"}`; 1 pytest passes
- Frontend: React + TypeScript page shows the backend status (`ok`); `npm run build` passes
- Database: PostgreSQL 16 runs in Docker and accepts connections (the app does not use it yet)

## Pending
- `api` and `web` Docker services: written, config validates, containers never run
- Database models and Alembic migrations
- Synthetic data generator (`make data` and `make test-data` point to files that do not exist yet)
- Demand forecasting (Random Forest, transfer learning)
- Operations simulation (SimPy) and staffing optimizer (Optuna)
- Sentiment analysis (DistilBERT)
- Dashboard and plain-language insights

## Run it (PowerShell, from the repo root)
One-time setup:

    python -m venv backend\.venv
    backend\.venv\Scripts\python -m pip install -r backend\requirements.txt
    npm --prefix frontend install

Then:

    docker compose up -d
    cd backend; .\.venv\Scripts\python -m uvicorn app.main:app --reload
    npm --prefix frontend run dev    # second terminal, from the repo root

Open http://localhost:5173. Tests: `cd backend; .\.venv\Scripts\python -m pytest -q`
