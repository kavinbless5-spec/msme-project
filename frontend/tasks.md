# Frontend Implementation Tasks

## Phase 1: Setup & Layout
- [x] Clean up Vite boilerplate (`App.tsx`, `index.css`).
- [x] Install UI dependencies (e.g., `lucide-react` for icons, a charting library like `recharts`).
- [x] Create a Main Layout with navigation (Dashboard, Inventory, Orders, Suppliers, Capacity).

## Phase 2: Dashboard (Control Tower)
- [x] **Alerts Widget**: Display real-time alerts with severity colors.
- [x] **Recommendations Widget**: List actionable suggestions.
- [x] **System Status**: Show last balancing run time and health.

## Phase 3: Operational Management Views
- [x] **Inventory View**: Table showing on-hand, WIP, and reserved stock per product.
- [x] **Orders View**: Timeline or list of customer demand.
- [x] **Purchase Orders**: Track incoming supply from suppliers.
- [x] **Capacity Config**: Interface to update daily production limits.

## Phase 4: Data Integration
- [x] Setup Axios/Fetch service layer for API communication.
- [x] Implement React hooks for data fetching (`useProducts`, `useAlerts`, etc.).
- [x] Implement form handling for creating orders and updating inventory.

## Phase 5: Visualization
- [x] **Supply-Demand Chart**: Visual representation of stock projections vs demand.
- [x] **Capacity Utilization**: Gauge or bar chart for machine limits.

## Phase 6: Polish & Validation
- [x] Implement loading states and error boundaries.
- [x] Add toast notifications for alert resolutions and recommendation approvals.
- [x] Ensure responsive design for tablets/desktops (common in factory floors).

## Phase 7: Advanced Trust & Sustainability (New Requirements)
- [ ] **Damaged Goods UI**: Interface to report damage and track replacements.
- [ ] **Insurance Dashboard**: Visual indicators for micro-insurance coverage and claims.
- [ ] **ESG Tracking**: Carbon footprint display and compliance status indicators.
- [ ] **Smart Reorder UI**: Detailed suggestion cards with quantity and supplier options.
- [ ] **Trust Score Profile**: MSME Trust Index visualization and history.
