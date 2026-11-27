# Ritu / Ops — Responsive Sales Dashboard

A responsive React + Vite admin dashboard built against the supplied SkillNexa assignment fixtures. It demonstrates sales KPIs, monthly completed-revenue trends, order-status mix, searchable/filterable transactions, sorting, pagination and CSV export.

> **Data note:** All figures are static demonstration fixtures covering 1 August–15 November 2026. This UI is not connected to a live backend and must not be represented as live operating data.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with:

```bash
npm run build
npm run preview
```

## Component structure

```text
src/
├── components/
│   ├── Header.jsx             # Breadcrumb, profile, CSV export action
│   ├── Sidebar.jsx            # Responsive navigation shell
│   ├── StatCard.jsx           # Reusable KPI card
│   └── TransactionTable.jsx   # Semantic table, sorting and pagination
├── data/
│   ├── summary_reference.json # Authoritative KPI fixture values
│   └── transactions.json      # 72 sample transactions
├── styles/
│   └── base.css               # Responsive design system and breakpoints
├── App.jsx                    # Dashboard composition, filters and chart
├── data.js                    # Fixture data exports
└── main.jsx                   # React entry point
```

## Features

- Four KPI cards use the provided `summary_reference.json` values.
- Monthly revenue chart totals completed transactions from the supplied fixture.
- Transaction table displays all 72 records by default, 10 per page.
- Search covers transaction ID, product name/ID, region and channel.
- Filters include status, channel and date range.
- Table sorting supports newest, oldest, highest amount and lowest amount.
- CSV export downloads the currently filtered result set.
- Responsive layout targets desktop (1440px), tablet (768px) and narrow mobile (390px).
- Keyboard-visible focus states and semantic table headers are included.

## Data and calculations

KPI values are sourced from `data/summary_reference.json`, not recomputed inside presentation components. The chart groups completed transaction amounts by month. The table uses the supplied transaction fixture and formats amounts as INR and dates for display.

## Deployment

### Vercel
1. Push this project folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy and copy the HTTPS deployment URL into the submission.

### Netlify
1. Push this project folder to GitHub and import it in Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy and copy the HTTPS deployment URL into the submission.

No environment variables or backend credentials are required for this fixture-based demo.

## Scope limitations

- Sidebar destinations other than Overview are navigation placeholders; only the Overview dashboard is in scope.
- Notifications and profile controls are visual shell elements.
- The sales chart is an SVG visualization implemented locally; no external chart library is required.
- No API integration, authentication or persistent user settings are implemented because the supplied brief requests a frontend demonstration using mock data.

## Quality verification

Run `npm run build` before deployment. Verify the layout at 1440px, 1024px, 768px and 390px, exercise the filters/sort/pagination/export, and inspect the browser console. Record only tests actually performed in `ACCEPTANCE_TEST_LOG.csv`.
