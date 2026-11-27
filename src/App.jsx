import React, { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import StatCard from './components/StatCard.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import { transactions, summary } from './data.js';
import './styles/base.css';

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
const monthLabel = date => new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short' });

function SalesChart({ rows }) {
  const completed = rows.filter(row => row.status === 'Completed');
  const months = ['Aug', 'Sep', 'Oct', 'Nov'];
  const totals = months.map((month, index) => completed.filter(row => new Date(`${row.date}T00:00:00`).getMonth() === [7,8,9,10][index]).reduce((sum, row) => sum + row.total_inr, 0));
  const max = Math.max(...totals, 1);
  const points = totals.map((value, index) => `${40 + index * 105},${150 - (value / max) * 112}`).join(' ');
  return <section className="panel chart-panel">
    <div className="panel-heading"><div><h2>Sales performance</h2><p>Completed revenue by month · Aug–Nov 2026</p></div><span className="chart-legend"><i /> Revenue</span></div>
    <div className="chart-wrap">
      <svg viewBox="0 0 390 190" role="img" aria-label={`Monthly completed revenue: ${totals.map((v,i)=>`${months[i]} ${money(v)}`).join(', ')}`} className="sales-chart">
        {[38,75,112,150].map(y=><line key={y} x1="28" x2="365" y1={y} y2={y} className="grid-line"/>)}
        <polyline points={points} className="chart-line"/>
        {totals.map((value,index)=><g key={months[index]}><circle cx={40+index*105} cy={150-(value/max)*112} r="4.5" className="chart-dot"/><text x={40+index*105} y="178" textAnchor="middle" className="axis-label">{months[index]}</text></g>)}
      </svg>
    </div>
    <div className="chart-foot">{totals.map((value,index)=><div key={months[index]}><span>{months[index]}</span><strong>{money(value)}</strong></div>)}</div>
  </section>;
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [status, setStatus] = useState('All');
  const [channel, setChannel] = useState('All');
  const [query, setQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const completed = transactions.filter(row => row.status === 'Completed');
  const filtered = useMemo(() => transactions.filter(row => {
    const term = query.trim().toLowerCase();
    return (status === 'All' || row.status === status) &&
      (channel === 'All' || row.channel === channel) &&
      (!dateFrom || row.date >= dateFrom) && (!dateTo || row.date <= dateTo) &&
      (!term || [row.transaction_id,row.product_name,row.product_id,row.region,row.channel].some(value => String(value).toLowerCase().includes(term)));
  }), [status, channel, query, dateFrom, dateTo]);
  const metrics = [
    { label: 'Completed revenue', value: money(summary.completed_revenue_inr), supportingText: 'Across completed orders', icon: '₹', tone: 'mint' },
    { label: 'Completed orders', value: summary.completed_orders.toLocaleString('en-IN'), supportingText: 'Successfully completed', icon: '↗', tone: 'blue' },
    { label: 'Average order value', value: money(summary.average_order_value_inr), supportingText: 'Per completed order', icon: '◎', tone: 'amber' },
    { label: 'Units sold', value: summary.units_sold.toLocaleString('en-IN'), supportingText: 'Items in completed orders', icon: '▦', tone: 'violet' }
  ];
  const exportCsv = () => {
    const columns = ['transaction_id','date','product_name','category','channel','quantity','total_inr','status','region'];
    const csv = [columns.join(','), ...filtered.map(row => columns.map(key => `"${String(row[key]).replaceAll('"','""')}"`).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8;'}));
    const link = document.createElement('a'); link.href = url; link.download = 'ritu-ops-transactions.csv'; link.click(); URL.revokeObjectURL(url);
  };
  return <div className="shell">
    <Sidebar selected={activeNav} onSelect={setActiveNav}/>
    <main className="main-content">
      <Header active={activeNav} onExport={exportCsv}/>
      {activeNav === 'Overview' ? <>
        <div className="welcome-row"><div><p className="eyebrow">OVERVIEW</p><h2>Good morning, Ritu <span>✦</span></h2><p className="muted">Here’s what’s happening with your store.</p></div><div className="period-pill">01 Aug – 15 Nov 2026</div></div>
        <section className="metrics-grid" aria-label="Sales statistics">{metrics.map(metric=><StatCard key={metric.label} {...metric}/>)}</section>
        <div className="content-grid"><SalesChart rows={completed}/><section className="panel snapshot-panel"><div className="panel-heading"><div><h2>Order snapshot</h2><p>Current order status</p></div></div><div className="snapshot-total"><strong>{transactions.length}</strong><span>Total transactions</span></div><div className="status-breakdown">{['Completed','Pending','Refunded'].map((name,i)=>{const count=transactions.filter(row=>row.status===name).length;return <div className="status-row" key={name}><div><span className={`status-dot dot-${name.toLowerCase()}`}/>{name}</div><strong>{count}</strong><div className="bar-track"><i className={`bar-${name.toLowerCase()}`}/></div></div>})}</div></section></div>
        <section className="panel transactions-panel">
          <div className="table-title"><div><h2>Recent transactions</h2><p>Search and filter your sales activity</p></div><span className="record-count">{filtered.length} of {transactions.length} records</span></div>
          <div className="filters">
            <label className="search-field"><span aria-hidden="true">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search transactions..." aria-label="Search transactions"/></label>
            <label className="filter-select"><span className="sr-only">Payment status</span><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Completed</option><option>Pending</option><option>Refunded</option></select></label>
            <label className="filter-select"><span className="sr-only">Sales channel</span><select value={channel} onChange={e=>setChannel(e.target.value)}><option>All</option><option>Online Store</option><option>Marketplace</option><option>Wholesale</option></select></label>
            <label className="date-filter"><span className="sr-only">From date</span><input type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)}/></label>
            <label className="date-filter"><span className="sr-only">To date</span><input type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)}/></label>
            <button className="clear-btn" onClick={()=>{setStatus('All');setChannel('All');setQuery('');setDateFrom('');setDateTo('')}}>Reset</button>
          </div>
          <TransactionTable transactions={filtered}/>
        </section>
        <footer className="page-footer"><span>Ritu / Ops · Sales administration</span><span>Fixture data · 01 Aug – 15 Nov 2026</span></footer>
      </> : <section className="placeholder-panel"><div className="placeholder-icon">✦</div><h2>{activeNav}</h2><p>This section is outside the current dashboard scope. Return to Overview to view sales statistics and transactions.</p><button onClick={()=>setActiveNav('Overview')}>Back to overview</button></section>}
    </main>
  </div>;
}
