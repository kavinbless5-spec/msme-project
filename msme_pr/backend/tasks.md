# Backend Implementation Tasks

## Phase 1: Foundation & Data Modeling
- [x] Initialize Node.js project (`npm init -y`).
- [x] Install dependencies: `express`, `mysql2`, `dotenv`, `cors`.
- [x] Create `.env` template with database credentials.
- [x] Implement database connection pool utility.
- [x] Verify connection to `msme_control` database.

## Phase 2: Core Infrastructure
- [x] Setup Express server scaffolding.
- [x] Implement global error handling middleware.
- [x] Setup standard API response wrapper.
- [x] Define basic routing structure.

## Phase 3: Operational Data Modules (CRUD)
- [x] **Product Management**: `GET /products`, `POST /products`, `PUT /products/:id`.
- [x] **Inventory**: `GET /inventory`, `PATCH /inventory/:id` (on-hand, wip, reserved).
- [x] **Demand (Orders)**: `GET /orders`, `POST /orders`, `PATCH /orders/:id`.
- [x] **Suppliers & POs**: CRUD for suppliers and purchase orders.
- [x] **Capacity**: `GET /capacity`, `PUT /capacity/:id`.

## Phase 4: Balancing Engine (The Core)
- [x] Implement `calculateProjections(productId)`: Simulate future stock levels.
- [x] Implement `checkImbalances()`: Logic to detect stockouts and overstocks.
- [x] Implement `validateCapacity()`: Compare demand vs production limits.

## Phase 5: Alert System
- [x] Implement automated alert generation during balancing runs.
- [x] Create `GET /alerts` endpoint with filtering (severity, status).
- [x] Create `PATCH /alerts/:id` for status updates (acknowledged/resolved).

## Phase 6: Recommendation Engine
- [x] Implement rule-based logic to generate suggestions based on alerts.
- [x] Create `GET /recommendations` endpoint.
- [x] Implement `POST /recommendations/:id/approve` logic.

## Phase 7: Automation Layer
- [x] Implement a scheduler (e.g., `node-cron`) to run the balancing engine periodically.
- [x] Log balancing run details to `balancing_runs` table.

## Phase 8: Validation
- [x] Create test scripts for "Sudden demand increase" scenario.
- [x] Create test scripts for "Supplier delay" scenario.
- [x] Create test scripts for "Capacity overload" scenario.

## Phase 9: Advanced Trust & Sustainability (New Requirements)
- [ ] **Damaged Stock Workflow**: Implement escrow hold + auto-scheduled replacement (7-10 days).
- [ ] **Dynamic Insurance**: Auto-trigger micro-insurance for "At Risk" or "Damaged" goods.
- [ ] **Carbon & Compliance**: Track carbon footprint per shipment and alert on threshold breaches.
- [ ] **Smart Reorders**: Proactive reorder quantity + supplier suggestions for at-risk SKUs.
- [ ] **Trust Score Ledger**: Transaction-based trust scoring system for MSMEs.
