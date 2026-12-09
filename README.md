# RouteSphere

Compact fleet and shipment operations platform built for the RouteSphere assessment.

## Stack
- Next.js App Router, TypeScript, Tailwind CSS
- Express + Prisma business API
- FastAPI tracking and deterministic route sequencing
- PostgreSQL on Neon
- Vercel web hosting; Render API and tracking hosting

## Main workflows
- Dispatcher dashboard, shipment search, filtering, and creation
- Assignment, capacity checks, and validated shipment state transitions
- Driver task/status workflow
- Append-only GPS event history with duplicate protection and latest-by-event-time projection
- Delivery proof, fleet, drivers, maintenance
- Python route sequencing and ETA estimate
- Request IDs, validation, safe errors, health endpoints, unit tests

## Local setup
1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Run `npm install`.
3. Run `npm run db:generate && npm run db:push && npm run db:seed`.
4. Start Express with `npm run dev:api`.
5. In `services/tracking`, install requirements and run `uvicorn app.main:app --reload --port 8001`.
6. Start the web app with `npm run dev:web`.

`NEXT_PUBLIC_API_URL` defaults to `http://localhost:4000/api`; `TRACKING_SERVICE_URL` defaults to `http://localhost:8001`.

## Tests
- `npm run test:api`
- `cd services/tracking && pytest`

## Architecture
Next.js calls Express; Express owns core business data in PostgreSQL and calls FastAPI for bounded route/tracking calculations. GPS events are preserved; current position is selected by the event's recorded timestamp, not arrival time. Route sequencing uses nearest-neighbour over straight-line distances and is not a road routing engine.

## Demo and security notes
The demo UI uses `x-demo-role` to exercise role boundaries. This is an assessment-only identity shim, not production authentication. Replace it with JWT/session authentication and tenant-level authorization before real use. All records and coordinates are synthetic. No commercial maps, GPS device feed, paid AI API, notification provider, or shipping-label vendor is claimed as integrated. Core flows do not depend on these external systems.
