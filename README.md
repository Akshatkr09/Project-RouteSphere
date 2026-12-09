# RouteSphere

A compact logistics operations demo for managing shipments, dispatch assignments, fleet records, and delivery tracking data.

## Stack

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS
- **Business API:** Node.js, Express, Prisma
- **Route service:** Python, FastAPI, Pydantic
- **Database:** PostgreSQL (Neon)
- **Hosting:** Vercel (web), Render (API and route service)

## Live deployment

- **Web:** https://routesphere-web.vercel.app
- **Express API:** https://routesphere-api-v3pb.onrender.com
- **FastAPI service:** https://routesphere-tracking-py311.onrender.com
- **FastAPI OpenAPI docs:** https://routesphere-tracking-py311.onrender.com/docs

## Implemented workflows

### Web application
- API-backed sign-in using an expiring HMAC-signed bearer token.
- Overview with live shipment and fleet summary data.
- Shipment list with client-side search and status filters (the API currently loads up to 50 rows).
- Create shipment form.
- Dispatch board with driver/vehicle assignment.
- Shipment lifecycle updates enforced by the API; assignment must go through the dispatch endpoint.
- Live Tracking view showing shipment status and explaining the GPS event API; it is **not** a live map.
- Fleet vehicle register and maintenance list (read-only).
- Driver directory (read-only).
- Warehouse status board.
- Analytics summary and account settings/sign-out.

These are dispatcher-oriented demo views. They are not separate, permission-scoped driver, warehouse, fleet-admin, and customer portals.

### API and services
- Shipment list/create, fleet, driver/vehicle assignment, lifecycle status, GPS ingestion/history, and proof-of-delivery endpoints.
- Transactional driver/vehicle reservation with availability and capacity checks; resources are released when an assigned shipment is delivered or cancelled.
- Server-side shipment state-transition validation.
- GPS event coordinate validation, unique event keys, append-only event history, and latest-position selection by `recordedAt`.
- Delivery proof endpoint, available after a shipment is marked delivered.
- FastAPI health endpoint and deterministic nearest-neighbour route sequencing with straight-line distance and duration estimates.
- Request IDs, rate limiting, CORS configuration, Zod/Pydantic input validation, and safe API error responses.
- Synthetic seed data for demonstration.

Some backend capabilities (GPS ingestion/history, proof of delivery, and route optimization) are API-level features and do not currently have complete interactive workflows in the web UI.

## Repository layout

```text
apps/
  api/                 Express API and Prisma schema/seed
  web/                 Next.js dashboard
services/
  tracking/            FastAPI route service
docs/
  ASSESSMENT-MAPPING.md
```

## Local setup

Requirements: Node.js 20+, Python 3.11+, PostgreSQL.

1. Copy `.env.example` to `.env` and set the required values.
2. Install Node dependencies: `npm install`.
3. Generate Prisma Client and create the schema: `npm run db:generate && npm run db:push`.
4. Seed synthetic records: `npm run db:seed`.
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

- API domain tests: `npm run test:api`
- FastAPI tests: run `pytest` from `services/tracking`.

Test files are included in the repository. A successful test run has not been captured as part of this deployment review; run both commands and retain their output as submission evidence.

## Architecture and data integrity

Next.js calls Express. Express owns shipment, fleet, GPS-event, and proof records in PostgreSQL. FastAPI is a separate service for route sequencing and estimates. GPS records are retained as events; the latest position is derived from event time rather than arrival order. A unique event key prevents duplicate event rows on retries.

The route algorithm is a nearest-neighbour heuristic using straight-line distances. It does not account for road networks, traffic, vehicle capacity, delivery windows, or live ETA feeds. The Express route endpoint currently sends a fixed sample set of stops.

## Deployment configuration

- Web app: Vercel project `routesphere-web`, root directory `apps/web`.
- Express API: Render service `routesphere-api`.
- Tracking/route service: Render service `routesphere-tracking-py311`.
- Database: Neon PostgreSQL project `routesphere`.

Configure `DATABASE_URL`, `AUTH_SECRET`, `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, `TRACKING_SERVICE_URL`, and `CORS_ORIGIN` in the API environment. Configure `NEXT_PUBLIC_API_URL` in Vercel. Never commit `.env` or production secrets.

The demo login is prefilled on the sign-in page. It is for assessment demonstration only. Do not reuse the demo account or credentials for a real deployment.

## Known limitations and security boundary

- All records and GPS examples are synthetic.
- The app is a dispatcher-oriented demo, not a complete multi-role logistics product.
- Authentication uses a signed bearer token with an eight-hour expiry. Refresh-token rotation, server-side revocation, password reset, and account administration are not implemented.
- Role checks are coarse endpoint allowlists. Driver assignment ownership, customer shipment visibility, tenant isolation, and row-level location-history authorization are not implemented. Do not use this deployment with real customer or location data.
- The demo account is provisioned at API startup only when it does not already exist; changing its environment password does not automatically update an existing account.
- Route sequencing is a nearest-neighbour estimate over straight-line distances, not road routing.
- No live GPS device feed, interactive map, external geocoder, notification vendor, or shipping-label provider is integrated.
- Fleet and driver screens are read-only. GPS ingestion, GPS history, proof of delivery, and route optimization are API-level capabilities without complete UI workflows.
- No Redis queue/worker, Docker Compose stack, GitHub Actions pipeline, Express Swagger/Postman collection, Playwright suite, or full incident simulation/RCA is included.
- No AI/agentic feature is integrated.

See [docs/ASSESSMENT-MAPPING.md](docs/ASSESSMENT-MAPPING.md) for the assessment-by-assessment coverage summary.
