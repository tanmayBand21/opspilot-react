# OpsPilot

OpsPilot is a small operations dashboard built with React and TypeScript. It brings a few common logistics workflows into one place: checking shipment activity, searching deliveries, reviewing tracking events, and adding a shipment record.

This is an independent portfolio project. The workspace, customers, routes, tracking references, dates, and amounts are made-up examples.

## What you can try

- Review shipment totals and delivery activity.
- Filter the shipment list by status.
- Search by shipment, tracking reference, customer, route, or carrier.
- Open a shipment to see its route and tracking history.
- Add a shipment using the create form.
- Resize the browser to explore the responsive layout.

## How the data works

There is no backend yet. The app loads fixture records through a small mock API service. The service waits briefly before returning the local data so the dashboard can demonstrate a loading state similar to a real request.

New shipments are added to React state in the browser. They are not saved to a database and disappear when the page is refreshed. The error state and retry path are included in the data-loading hook so a real API can be introduced later without tying the UI directly to fetch logic.

## Built with

- React 19 and TypeScript
- Vite for local development and production builds
- Recharts for the activity chart
- Lucide React for interface icons
- Vitest, React Testing Library, and jest-dom for tests
- GitHub Actions for automated checks

## Run it locally

You'll need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints a local address in the terminal. Open that address in your browser.

## Run the checks

```bash
npm run typecheck
npm test
npm run build
```

## A note on scope

This is a frontend demonstration, not a live logistics platform. It does not connect to carriers, process payments, authenticate users, or store records permanently. No employer or client source code is included.

## What's next

- Split the dashboard into focused page and feature components.
- Add editing and pagination to the shipment list.
- Expand tests around search, filtering, and form validation.
- Add a live demo and project screenshots once the interface is ready.
