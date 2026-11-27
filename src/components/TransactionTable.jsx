
import React, { useMemo, useState } from 'react';

const money = value =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);

const date = value =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${status.toLowerCase()}`}>
      <i />
      {status}
    </span>
  );
}

export default function TransactionTable({ transactions }) {

  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const sorted = useMemo(() =>
    [...transactions].sort((a, b) =>
      sort === 'newest' ? b.date.localeCompare(a.date) :
      sort === 'oldest' ? a.date.localeCompare(b.date) :
      sort === 'amount-high' ? b.total_inr - a.total_inr :
      a.total_inr - b.total_inr
    ), [transactions, sort]
  );

  const pageSize = 10;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pages);

  const rows = sorted.slice(
    (current - 1) * pageSize,
    current * pageSize
  );

  return (
    <>
      <div className="table-scroll">

        {/* Desktop and Tablet Table */}
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Product</th>

              <th>
                Date
                <label className="sr-only" htmlFor="sort-order">
                  Sort transactions
                </label>

                <select
                  id="sort-order"
                  className="sort-select"
                  value={sort}
                  onChange={e => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="amount-high">Highest amount</option>
                  <option value="amount-low">Lowest amount</option>
                </select>
              </th>

              <th>Channel</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {rows.map(row => (
              <tr key={row.transaction_id}>
                <td>
                  <strong className="transaction-id">
                    {row.transaction_id}
                  </strong>
                  <span className="sub-cell">
                    {row.region} region
                  </span>
                </td>

                <td>
                  <strong className="product-name">
                    {row.product_name}
                  </strong>
                  <span className="sub-cell">
                    {row.product_id} · Qty {row.quantity}
                  </span>
                </td>

                <td>{date(row.date)}</td>
                <td>{row.channel}</td>

                <td className="amount-cell">
                  {money(row.total_inr)}
                </td>

                <td>
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile Transaction Cards */}
        <div className="mobile-transaction-list">
          {rows.map(row => (
            <article
              className="mobile-transaction-card"
              key={row.transaction_id}
            >

              <div className="mobile-transaction-top">
                <div>
                  <strong className="transaction-id">
                    {row.transaction_id}
                  </strong>

                  <span className="sub-cell">
                    {row.region} region
                  </span>
                </div>

                <StatusBadge status={row.status} />
              </div>

              <div className="mobile-transaction-product">
                <strong>{row.product_name}</strong>

                <span>
                  {row.product_id} · Qty {row.quantity}
                </span>
              </div>

              <div className="mobile-transaction-meta">

                <div>
                  <span>Date</span>
                  <strong>{date(row.date)}</strong>
                </div>

                <div>
                  <span>Channel</span>
                  <strong>{row.channel}</strong>
                </div>

                <div>
                  <span>Amount</span>
                  <strong className="amount-cell">
                    {money(row.total_inr)}
                  </strong>
                </div>

              </div>
            </article>
          ))}
        </div>

        {rows.length === 0 && (
          <div className="empty-state">
            <strong>No transactions found</strong>
            <span>Try changing your search or filters.</span>
          </div>
        )}

      </div>

      {/* Pagination */}
      <div className="table-pagination">

        <span>
          Showing {sorted.length
            ? ((current - 1) * pageSize + 1)
            : 0}
          –{Math.min(current * pageSize, sorted.length)}
          {' '}of {sorted.length}
        </span>

        <div>
          <button
            type="button"
            disabled={current === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
          >
            ← Previous
          </button>

          <span className="page-number">
            {current} / {pages}
          </span>

          <button
            type="button"
            disabled={current === pages || sorted.length === 0}
            onClick={() => setPage(p => Math.min(pages, p + 1))}
          >
            Next →
          </button>
        </div>

      </div>
    </>
  );
}
