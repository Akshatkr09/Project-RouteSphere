# RouteSphere

A compact logistics and fleet operations platform built for the RouteSphere technical assessment.

## Stack
- **Frontend:** Next.js App Router, TypeScript, Tailwind CSS
- **Business API:** Node.js, Express, Prisma
- **Tracking / route service:** Python, FastAPI, Pydantic
- **Database:** PostgreSQL (Neon)
- **Hosting:** Vercel (web), Render (API and tracking)

## Implemented workflows
- API-backed sign-in with expiring HMAC-signed sessions and protected API routes\n- Separate Overview, Shipments, Dispatch, Live Tracking, Fleet, Drivers, Warehouse, Analytics, and Settings screens\n- Live shipment KPIs, search, status filters, shipment creation, assignment, and lifecycle updates
- Shipment assignment endpoint with driver/vehicle validation and capacity check
- Server-side shipment lifecycle state machine
- GPS event ingestion with coordinate validation, unique event keys, append-only history, and latest-by-recorded-time projection
- Delivery proof capture
- Fleet, driver, and maintenance records
- FastAPI deterministic nearest-neighbour route sequencing and ETA estimate
- Health endpoints, request IDs, rate limiting, schema validation, and safe API error responses
- Seeded synthetic records for assessment demonstration

## Repository layout
```text
apps/
  api/                 Express API and Prisma schema/seed
  web/                 Next.js dashboard
services/
  tracking/            FastAPI tracking and route service
docs/
  ASSESSMENT-MAPPING.md
```

## Local setup
Requirements: Node.js 20+, Python 3.11+, PostgreSQL.

1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Run `npm install`.
3. Generate Prisma client and create schema: `npm run db:generate && npm run db:push`.
4. Seed demo records: `npm run db:seed`.
5. Start Express: `npm run dev:api`.
6. Start FastAPI from the repository root:
   ```bash
   python -m venv .venv
   # Windows PowerShell: .venv\\Scripts\\Activate.ps1
   # macOS/Linux: source .venv/bin/activate
   pip install -r services/tracking/requirements.txt
   uvicorn app.main:app --app-dir services/tracking --reload --port 8001
   ```
7. Start Next.js: `npm run dev:web`.

The web app reads `NEXT_PUBLIC_API_URL` (default `http://localhost:4000/api`). Express reads `TRACKING_SERVICE_URL` (default `http://localhost:8001`).

## Tests
- API/domain: `npm run test:api`
- Tracking: `pytest` from `services/tracking`.

## Architecture and reliability
Next.js calls Express. Express owns authoritative shipment, fleet, and proof records in PostgreSQL. FastAPI is a separate bounded service for route sequencing/ETA calculations. GPS records are retained as events; current position is derived by event timestamp, not arrival order. The event key is unique to make duplicate ingestion retry-safe.

## Deployment
- Web app: Vercel production project `routesphere-web`, root directory `apps/web`.
- Express API: Render web service `routesphere-api`.
- Tracking: Render web service `routesphere-tracking-py311`.
- Database: Neon project `routesphere`, PostgreSQL database `routesphere`.

Set `DATABASE_URL`, `AUTH_SECRET`, `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, `TRACKING_SERVICE_URL`, and `CORS_ORIGIN` in the API service environment. Set `NEXT_PUBLIC_API_URL` in Vercel. Never commit `.env`. Render and Vercel deploy from `main`.\n\n### Demo sign-in\n- Email: `demo@routesphere.app`\n- Password: `RouteSphereDemo!26`\n\nThe API creates this demo admin account on startup if it does not exist. Change the demo password and signing secret before any public or production use.

## Known limitations (important for review)
- All data and GPS points are synthetic.
- The UI currently focuses on the dispatcher workflow; dedicated driver, warehouse, customer tracking, and full fleet screens are not complete.
- `x-demo-role` is an assessment-only role switch, not authentication. Replace it with JWT/session authentication and tenant- and resource-level authorization before real use. Customer visibility is not yet row-scoped.
- Route sequencing uses nearest-neighbour over straight-line distances, not road-network navigation.
- No commercial map/geocoding service, live GPS device feed, notification vendor, or shipping-label provider is integrated.
- No Redis queue/worker, Docker Compose stack, GitHub Actions pipeline, Express Swagger/Postman collection, Playwright suite, or production incident runbook is claimed as complete.
- AI is intentionally not wired into core logistics operations. The PDF allows mocked providers for deterministic work; no paid model credential is required for the current functional workflows.

See [docs/ASSESSMENT-MAPPING.md](docs/ASSESSMENT-MAPPING.md) for the assessment-by-assessment coverage summary.
