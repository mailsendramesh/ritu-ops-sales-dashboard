import React from 'react';
export default function StatCard({label,value,supportingText,icon,tone}) {
  return <article className="stat-card"><div className="stat-top"><span className="stat-label">{label}</span><span className={`stat-icon ${tone}`} aria-hidden="true">{icon}</span></div><strong className="stat-value">{value}</strong><span className="stat-support">{supportingText}</span></article>;
}
