import React from 'react';
export default function Header({ active, onExport }) {
  return <header className="header"><div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{active==='Overview'?'Sales overview':active}</strong></div><div className="header-actions"><button className="export-btn" type="button" onClick={onExport}><span>↓</span> Export CSV</button><button className="icon-button notification" aria-label="Notifications" type="button">♧<i/></button><div className="profile"><div className="avatar">RM</div><div><strong>Ritu Mishra</strong><span>Administrator</span></div><span className="chevron">⌄</span></div></div></header>;
}
