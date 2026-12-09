# RouteSphere Tracking Service

FastAPI service for deterministic route sequencing and lightweight ETA estimation.

## Local run
From the repository root:

```bash
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r services/tracking/requirements.txt
uvicorn app.main:app --app-dir services/tracking --reload --port 8001
```

Health: `GET /health`

Optimization: `POST /routes/optimize`

Example body:

```json
{"stops":[{"id":"hub","latitude":25.5941,"longitude":85.1376},{"id":"drop-1","latitude":24.7914,"longitude":85.0002}]}
```

The optimizer uses nearest-neighbour sequencing on straight-line distances. It does not query a road network and should be treated as an estimate, not navigation guidance.

## Tests
From this directory: `pytest`.
