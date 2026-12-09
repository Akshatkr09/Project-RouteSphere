# RouteSphere Assessment Mapping

This project is a compact, demonstrable learning implementation. The supplied assessment handbook describes 15 advanced hands-on assessments and additional AI/agentic extensions. The table below distinguishes implemented behavior from partial coverage and work not included. A visible screen or API endpoint is not treated as proof of a complete assessment.

| Assessment | Current implementation | Honest status |
|---|---|---|
| 01 Frontend | Dispatcher-oriented dashboard; overview, shipment list/create, dispatch assignment, status updates, tracking information, read-only fleet/driver views, warehouse status board, analytics, settings | **Partial.** No map view, customer tracking portal, or separate driver/warehouse role workflows. |
| 02 Backend APIs | Shipment list/create, fleet read, assignment, status, GPS ingestion/history, proof of delivery, route optimization | **Partial.** Maintenance/driver CRUD, notification/webhook APIs, and complete API coverage are absent. |
| 03 Database | PostgreSQL models for users, drivers, vehicles, shipments, GPS events, delivery proof, maintenance; indexes and relations | **Partial.** Route plans/stops and richer audit/tenant models are absent; schema was provisioned on Neon. |
| 04 Location and role security | Signed bearer-token login, token verification, endpoint role allowlists | **Partial / demo-only.** No refresh/revocation, tenant isolation, assignment ownership, customer row scoping, or location-history resource authorization. |
| 05 Python route optimization | FastAPI nearest-neighbour sequencing, Haversine distance, estimated duration, Pydantic coordinate validation | **Partial.** Straight-line heuristic only; no road network, capacity constraints, delivery windows, benchmark, or production ETA. |
| 06 FastAPI tracking service | FastAPI health and route-optimization endpoints; Express stores GPS events and exposes event history/latest position | **Partial.** GPS ingestion is in Express, not FastAPI; no separate fleet aggregation or live device feed. |
| 07 Dispatch and event engine | Transactional driver/vehicle reservation and release, capacity/availability checks, shipment lifecycle state machine, unique GPS event key, latest-by-event-time selection | **Partial.** No delayed-shipment scheduler or queue worker; the assignment transaction uses conditional resource claims to avoid double-booking. |
| 08 Integrations | Express-to-FastAPI route-service call with timeout and deterministic fallback | **Partial.** No maps/geocoding, notification, shipping-label, or provider sandbox integrations. |
| 09 Docker logistics stack | None | **Not implemented.** No Dockerfiles or Compose environment. |
| 10 Git collaboration | GitHub repository and commit history | **Partial.** No protected-main policy, required reviews, or documented PR workflow. |
| 11 CI/CD | Git-connected Vercel and Render deployments from `main` | **Partial.** No GitHub Actions quality/test pipeline. |
| 12 Testing | Vitest domain-rule tests and pytest FastAPI tests are present | **Partial.** No captured passing test run in this review; no Supertest, React Testing Library, Playwright, security, or concurrency suite. |
| 13 API documentation | Root README, assessment mapping, FastAPI-generated OpenAPI docs | **Partial.** No Express OpenAPI/Swagger spec or Postman collection. |
| 14 Deployment | Vercel frontend, Render Express and FastAPI services, Neon PostgreSQL | **Deployed.** Provider deployment records show successful live/ready deployments. Independent HTTP/browser verification was unavailable in this review environment. |
| 15 Incident simulation | GPS validation, event-time ordering, duplicate-key handling, request IDs, structured startup/error logs | **Partial.** No complete incident exercise, operator runbook, recorded evidence, or RCA report. |

## Important data-integrity behavior

GPS events are append-only. `eventKey` is unique so a duplicate retry cannot create a second event row. The latest position is selected by `recordedAt`, not `receivedAt`, so a late older event does not move the latest position backwards.

## Submission evidence still to capture

- Run `npm run test:api` from the repository root and save the terminal output.
- Run `pytest` from `services/tracking` and save the terminal output.
- Record a short end-to-end demo: sign in, create a shipment, assign a driver and vehicle, update its status, inspect fleet/driver/warehouse/analytics views, and sign out.
- Include screenshots or a short recording of the deployed UI and the FastAPI docs page.

The optional AI/agentic extensions in the handbook are not implemented and should not be presented as completed.
