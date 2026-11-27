# Feature requirements — Ritu / Ops

## Layout
Desktop 1440px: left 248px sidebar, header, four-card metrics row, transaction table. Tablet 768px: collapsed/compact sidebar and two-column metric grid. At narrow widths avoid clipping and make wide tables horizontally scroll inside their own containers.

## Components
- `Sidebar`/`Header` are supplied as functional navigation shell.
- `StatCard` takes label, value, optional supportingText, renders clear visual feedback/focus styles if interactive.
- `TransactionTable` takes transaction rows, uses semantic `table` headers, stable transaction keys, formats INR and ISO dates, and supports client-side search or sort. Do not mutate input data.
- Four reference KPI cards: Completed Revenue, Completed Orders, Average Order Value, Units Sold.
- Source is `transactions.json` (72 records), `summary_reference.json` (authoritative calculations), and `ui_options.json`.

## Quality
React functional components, Hooks for state, PascalCase files, no inline styles, scoped classnames, no sensitive credentials, no console errors; keyboard navigation and clear focus. Build must succeed. Verify at 1440px, 1024px, 768px, and 390px; screenshot at desktop and tablet. Ensure tables/cards read well across screens.
