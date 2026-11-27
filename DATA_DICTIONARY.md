# Dashboard data contract

`transactions.json` contains 72 complete, static records. Use a data module; do not hardcode individual values inside display components. Every record has `transaction_id`, `date` (ISO YYYY-MM-DD), `product_id`, `product_name`, `category`, `channel`, `quantity` (integer), `unit_price_inr` (numeric INR), `total_inr` (quantity × unit price), `status` (Completed, Pending, Refunded), `region`.

The KPI reference uses **Completed** records only. Four cards: completed revenue, completed orders, average order value, units sold. Currency is INR. Display all 72 in transaction table by default. Provide reliable date and status formatting. All data is fixture data, not live operating results.
