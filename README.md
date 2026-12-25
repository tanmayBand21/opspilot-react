# OpsPilot

A React and TypeScript operations dashboard for exploring shipment workflows, delivery performance, and day-to-day logistics visibility.

**Status:** Early portfolio build. This version uses fictional sample data and local component state. It is not connected to a carrier, customer, payment, or production system.

## What is included

- Operations overview with shipment summary metrics.
- Weekly shipment activity chart and delivery performance snapshot.
- Search across shipment ID, tracking reference, customer, route, and carrier.
- Status filters for processing, in-transit, delivered, and delayed shipments.
- Shipment detail drawer with route information and a tracking-event timeline.
- Create-shipment form with basic required-field validation.
- Responsive layout for desktop, tablet, and mobile widths.
- Empty search state, keyboard-accessible table rows, and focused interaction states.

## Stack

- React 19 and TypeScript
- Vite
- Recharts for data visualization
- Lucide React for icons
- Vitest and React Testing Library
- GitHub Actions for type checks, tests, and production builds

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run typecheck
npm test
npm run build
```

## Project boundaries

All names, tracking references, locations, dates, and amounts are fictional. Records are stored in local page state and reset on refresh. No backend, authentication, real carrier integration, database, or payment processing is implemented.

## Next steps

- Extract dashboard sections into focused feature components.
- Add a typed mock API layer and realistic loading/error states.
- Add shipment editing and pagination.
- Add more tests for form validation, filtering, and empty states.
- Capture real application screenshots and publish a live demo after the UI is verified.

This is an independent portfolio project and is not affiliated with or derived from any employer or client application.