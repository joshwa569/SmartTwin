# SmartTwin

AI-Driven Digital Twin Framework for Intelligent Operational Planning and Decision Support in Small Businesses.
KTU B.Tech CSE, project group 10 (Joshwa, Gopika Shiju, Jerrin Joji, Layana Sunny). Guide: Prof. Mary Tressa Thomas.

## Quick start
```bash
cp .env.example .env          # set a password
make up                       # Postgres on :5432
pip install numpy pandas pytest
make data && make test-data   # synthetic data + tests
```
Backend and frontend arrive via the prompts in `docs/CLAUDE_CODE_PLAYBOOK.md`.

## Docs
- `docs/SmartTwin_SRS_v2.pdf` requirements
- `docs/WORKFLOW.md` how the team uses GitHub
- `docs/CLAUDE_CODE_PLAYBOOK.md` ordered prompts
- `docs/DATASETS.md` real and synthetic data
- `docs/PROGRESS.md` status for the guide
- `docs/ARCHITECTURE.md` how the parts fit

All demo data in `data/synthetic/` is generated, not real.
