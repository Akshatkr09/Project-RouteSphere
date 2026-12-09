# RouteSphere

**A logistics operations platform for shipment management, dispatch, fleet visibility, and delivery tracking.**

RouteSphere is a full-stack project built to bring common logistics operations into one place. It provides a dispatcher-oriented dashboard for managing shipments, assigning drivers and vehicles, viewing fleet and driver records, and monitoring shipment status. It also includes backend services for GPS event handling and basic route sequencing.

> **Project status:** This is a working assessment/demo implementation, not a production-ready logistics product. The README and assessment mapping intentionally distinguish implemented features from partial features and items not included.

## Live application

| Component | Link |
|---|---|
| Web application | [https://routesphere-web.vercel.app](https://routesphere-web.vercel.app) |
| Express API | [https://routesphere-api-v3pb.onrender.com](https://routesphere-api-v3pb.onrender.com) |
| Express API health | [https://routesphere-api-v3pb.onrender.com/health](https://routesphere-api-v3pb.onrender.com/health) |
| FastAPI tracking / route service | [https://routesphere-tracking-py311.onrender.com](https://routesphere-tracking-py311.onrender.com) |
| FastAPI health | [https://routesphere-tracking-py311.onrender.com/health](https://routesphere-tracking-py311.onrender.com/health) |
| FastAPI interactive API docs | [https://routesphere-tracking-py311.onrender.com/docs](https://routesphere-tracking-py311.onrender.com/docs) |
| GitHub repository | [Akshatkr09/Project-RouteSphere](https://github.com/Akshatkr09/Project-RouteSphere) |
| Assessment coverage | [docs/ASSESSMENT-MAPPING.md](docs/ASSESSMENT-MAPPING.md) |

The Render services may take a short time to wake up after inactivity.

## What the project does

RouteSphere is designed around a simple operational flow:

1. A dispatcher creates and reviews shipment records.
2. A shipment in the `CREATED` state can be assigned an available driver and vehicle.
3. The API checks resource availability and vehicle capacity before confirming dispatch.
4. Shipment status can be updated through the supported lifecycle.
5. When a shipment is delivered or cancelled, its assigned driver and vehicle are released.
6. GPS events, proof-of-delivery data, and route sequencing are supported through backend endpoints/services.

## Main features

### Web application

- Sign-in using a signed bearer token.
- Overview dashboard with shipment and fleet summary information.
- Shipment list, search/status filters, and shipment creation.
- Dispatch board for assigning drivers and vehicles to newly created shipments.
- Availability-aware driver and vehicle selection.
- Fleet vehicle register and maintenance information (read-only).
- Driver directory (read-only).
- Warehouse shipment-status board.
- Basic analytics and account sign-out.
- Live Tracking information view.

The current web interface is primarily a **dispatcher-oriented demo**. It does not provide separate, fully permission-scoped portals for drivers, customers, warehouse operators, and fleet administrators. The tracking screen is not a live map.

### Backend capabilities

- Shipment listing and creation.
- Fleet and driver/vehicle data retrieval.
- Shipment assignment and lifecycle status updates.
- Transactional driver/vehicle reservation with availability and capacity checks.
- Conditional updates to reduce the risk of concurrent double assignment.
- GPS event ingestion and history retrieval.
- Coordinate validation, unique event keys, and append-only GPS event history.
- Latest GPS position selected using the event's recorded timestamp, rather than request arrival order.
- Proof-of-delivery endpoint, available after delivery.
- Request IDs, rate limiting, CORS configuration, input validation, and safe API error responses.

### Python route service

- Separate FastAPI service.
- Health endpoint and interactive OpenAPI documentation.
- Deterministic nearest-neighbour route sequencing.
- Straight-line distance and duration estimates.

The route planner is a basic heuristic. It is not road-network routing and does not use live traffic, real map data, delivery time windows, or live ETA feeds.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js App Router, React, TypeScript, Tailwind CSS |
| Business API | Node.js, Express |
| ORM and database access | Prisma |
| Tracking / route service | Python, FastAPI, Pydantic |
| Database | PostgreSQL (Neon) |
| Web hosting | Vercel |
| API and Python service hosting | Render |
| API and service testing | Vitest, pytest |

## Architecture

```text
                 User / Dispatcher
                         |
                         v
              Next.js Web Application
                    (Vercel)
                         |
                         v
                  Express REST API
                    (Render)
                         |
              +----------+----------+
              |                     |
              v                     v
        PostgreSQL              FastAPI Service
          (Neon)                  (Render)
                                  |
                                  v
                         Route sequencing /
                         tracking service
```

- **Next.js** provides the browser-based application.
- **Express** owns the main logistics business API and interacts with PostgreSQL through Prisma.
- **PostgreSQL** stores the application's authoritative shipment, fleet, driver, GPS-event, and proof records.
- **FastAPI** is a separately deployed Python service for route sequencing and related processing.

## API overview

The following are the main Express API routes currently implemented. The API is mounted under `/api`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health check |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current authenticated user |
| GET | `/api/summary` | Dashboard summary |
| GET | `/api/shipments` | List shipments |
| POST | `/api/shipments` | Create a shipment |
| POST | `/api/shipments/:id/assign` | Assign driver and vehicle |
| PATCH | `/api/shipments/:id/status` | Update shipment status |
| POST | `/api/shipments/:id/gps` | Ingest a GPS event |
| GET | `/api/shipments/:id/gps` | Retrieve GPS event history |
| POST | `/api/shipments/:id/proof` | Add proof-of-delivery data |
| GET | `/api/fleet` | Retrieve fleet records |
| POST | `/api/routes/optimize` | Request route sequencing |

For the Python service, use the [FastAPI Swagger UI] (https://routesphere-tracking-py311.onrender.com/docs) to inspect the available request and response schemas.

## Dispatch rules and data integrity

Dispatch is handled by the backend rather than relying only on frontend checks.

- Only shipments in the `CREATED` state can be assigned through the dispatch endpoint.
- The API checks that the selected driver and vehicle are available.
- Vehicle capacity is checked before assignment.
- Driver, vehicle, and shipment updates are performed in a database transaction.
- Conditional resource updates help prevent two simultaneous requests from reserving the same resource.
- Delivered or cancelled shipments release their assigned driver and vehicle.
- GPS events are retained as history. The latest position is derived from `recordedAt`, so a late-arriving older event does not replace a newer position.
- A unique event key supports duplicate-event protection on retries.

## Demo access

The sign-in page provides the assessment demo login details. Use the credentials shown in the application/assessment setup.

**Please note:** the demo account and seeded records are intended only for evaluation. Do not use demo credentials or synthetic data for real operations.

## Local development setup

### Requirements

- Node.js 20 or later
- Python 3.11 or later
- PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Akshatkr09/Project-RouteSphere.git
cd Project-RouteSphere
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in the required local values.

The API uses configuration including:

- `DATABASE_URL`
- `AUTH_SECRET`
- `DEMO_ADMIN_EMAIL`
- `DEMO_ADMIN_PASSWORD`
- `TRACKING_SERVICE_URL`
- `CORS_ORIGIN`

The web application uses:

- `NEXT_PUBLIC_API_URL`

Do not commit `.env`, passwords, database URLs, tokens, or any production secrets.

### 3. Install dependencies and prepare the database

```bash
npm install
npm run db:generate
npm run db:push
npm run db:seed
```

### 4. Start the Express API

```bash
npm run dev:api
```

### 5. Start the FastAPI service

From the repository root:

```bash
python -m venv .venv
```

Activate the environment:

```powershell
# Windows PowerShell
.venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source .venv/bin/activate
```

Install Python dependencies and run the service:

```bash
pip install -r services/tracking/requirements.txt
uvicorn app.main:app --app-dir services/tracking --reload --port 8001
```

### 6. Start the Next.js application

In another terminal:

```bash
npm run dev:web
```

By default, the web app uses `http://localhost:4000/api` for the Express API, and Express uses `http://localhost:8001` for the tracking service. Update environment variables if your local ports differ.

## Tests

Test files are included in the repository.

### Express API domain tests

```bash
npm run test:api
```

### FastAPI tests

```bash
cd services/tracking
pytest
```

**Test status:** test files are present, but a successful full test run was not captured during the deployment review. Run the commands above and include the actual terminal output or CI evidence with the submission. Do not treat the presence of test files as proof that all tests pass.

## Known limitations

RouteSphere is a compact assessment implementation. The following items are not currently complete:

- No separate customer, driver, warehouse, and fleet-admin portals.
- No interactive live map or live GPS device feed.
- GPS ingestion/history and proof of delivery are API-level capabilities without complete interactive UI workflows.
- Fleet and driver screens are currently read-only.
- Route optimization uses nearest-neighbour sequencing and straight-line distance estimates; it does not use road networks or traffic.
- No external maps/geocoding, notification vendor, or shipping-label provider is integrated.
- No Redis queue/worker, Docker Compose stack, or GitHub Actions CI pipeline.
- No full Playwright end-to-end suite or captured test-run evidence.
- No complete Express Swagger/Postman collection; the FastAPI service exposes OpenAPI docs.
- No full incident simulation and root-cause-analysis package.
- No AI/agentic feature is integrated.

## Security and production-use note

Authentication uses a signed bearer token with an eight-hour expiry. Refresh-token rotation, server-side token revocation, password reset, and full account administration are not implemented. Role checks are coarse endpoint allowlists; tenant isolation, customer row-level access, driver assignment ownership, and fine-grained location-history authorization are not implemented.

The application uses synthetic demonstration data and should **not** be used with real customer, driver, or location information.

## Assessment coverage

The original assessment brief defines 15 mandatory hands-on assessments, plus optional AI/agentic extensions. RouteSphere implements selected parts of the brief and documents the gaps rather than presenting partial or mocked work as complete.

See **[Assessment Mapping](docs/ASSESSMENT-MAPPING.md)** for a feature-by-feature summary of what is implemented, partially implemented, and not included.

## Author

**Akshat Kumar**

- GitHub: [Akshatkr09](https://github.com/Akshatkr09)
- Project: [Project-RouteSphere](https://github.com/Akshatkr09/Project-RouteSphere)

---

*Built as a hands-on project to explore full-stack development, service boundaries, transactional dispatch workflows, and logistics-domain problem solving.*
