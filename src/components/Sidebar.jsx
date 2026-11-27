import React from 'react';
const navigation = [{name:'Overview',icon:'▦'},{name:'Transactions',icon:'↔'},{name:'Products',icon:'◇'},{name:'Reports',icon:'▤'},{name:'Settings',icon:'⚙'}];
export default function Sidebar({ selected, onSelect }) {
  return <aside className="sidebar" aria-label="Admin navigation">
    <a className="brand" href="#main-content" aria-label="Ritu Ops home"><img src="/ritu_ops_logo.svg" alt="Ritu Ops"/></a>
    <div className="workspace-label">WORKSPACE</div>
    <nav aria-label="Dashboard sections">{navigation.map(({name,icon})=><button className={selected===name?'nav-link selected':'nav-link'} type="button" key={name} onClick={()=>onSelect(name)} aria-current={selected===name?'page':undefined}><span className="nav-icon" aria-hidden="true">{icon}</span><span>{name}</span>{name==='Overview'&&<i className="active-indicator"/>}</button>)}</nav>
    <div className="sidebar-bottom"><div className="help-mark">?</div><div><strong>Need a hand?</strong><span>Visit help center</span></div></div>
  </aside>;
}
