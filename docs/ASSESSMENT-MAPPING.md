# RouteSphere Assessment Mapping

This implementation is intentionally scoped as a simple, demonstrable learning project. The PDF lists 15 advanced assessments; this repository implements a meaningful subset end-to-end and documents simulations instead of claiming production integrations.

| Assessment area | Current implementation | Status / limitation |
|---|---|---|
| 01 Frontend | Dispatcher dashboard, shipment search/filter/create, status action; responsive layout | Driver, warehouse, customer and fleet screens remain limited |
| 02 Backend APIs | Shipment list/create, assignment, status, GPS, proof of delivery, fleet, route optimization | Notifications, webhook and customer-tracking resource scope are not complete |
| 03 Database | PostgreSQL entities for drivers, vehicles, shipments, GPS events, proof and maintenance | Prisma schema; deployed schema created on Neon |
| 04 Security | API role allowlist through demo role header | Demo-only; replace with authenticated JWT/session and row-level tenant/resource authorization |
| 05 Route optimization | FastAPI nearest-neighbour with distance and duration estimates | Straight-line estimate; not a road-routing provider |
| 06 Tracking service | FastAPI health and optimizer; Express GPS ingestion/history | Event history stored in Postgres; latest by recorded timestamp |
| 07 Dispatch engine | Assignment transaction, vehicle capacity check, state transition validation, unique GPS event key | No production queue/retry worker or delayed-shipment scheduler |
| 08 Integrations | Bounded local route-service integration and graceful fallback | No external geocoder, SMS/email, or shipping-label vendor |
| 09 Docker | Not added | Add Dockerfiles/Compose only when a tested local container workflow is needed |
| 10 Git collaboration | GitHub repository and commit history | No branch-protection or PR workflow configured |
| 11 CI/CD | Vercel and Render Git-connected auto deploys | No GitHub Actions workflow yet |
| 12 Testing | Lifecycle, capacity and event-time domain tests; FastAPI contract tests | No full Supertest/Playwright/concurrency suite yet |
| 13 API documentation | README and endpoint descriptions | OpenAPI from FastAPI; Express Swagger/Postman collection not yet added |
| 14 Deployment | Vercel frontend, Render Express and FastAPI, Neon PostgreSQL | Provider health logs confirm service startup; independent URL fetch was unavailable in this environment |
| 15 Incident simulation | Event-time handling and validation patterns | No full recorded incident exercise or RCA report yet |

## Important data-integrity behavior
GPS events are append-only. `eventKey` is unique so retries cannot create duplicate event rows. Latest position is selected by `recordedAt` rather than `receivedAt`, so a late older event does not roll the latest position backwards.
