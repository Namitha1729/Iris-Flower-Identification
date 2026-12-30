import { Activity, Flower2, Gauge, History, Leaf, Menu, X } from 'lucide-react';

const links = [
  { id: 'overview', label: 'Overview', icon: Leaf },
  { id: 'identify', label: 'Identify a flower', icon: Flower2 },
  { id: 'insights', label: 'Model insights', icon: Gauge },
  { id: 'history', label: 'Prediction history', icon: History },
];

export default function Sidebar({ active, onNavigate, open, setOpen }) {
  return <>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={20}/> : <Menu size={20}/>}</button>
    {open && <button className="mobile-scrim" onClick={() => setOpen(false)} aria-label="Close navigation"/>}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand-lockup"><div className="brand-mark"><Flower2 size={21}/></div><div><div className="brand-name">IRIS<span> / LAB</span></div><div className="brand-sub">BOTANICAL INTELLIGENCE</div></div></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-link ${active === id ? 'active' : ''}`} onClick={() => { onNavigate(id); setOpen(false); }}><Icon size={17}/><span>{label}</span>{active === id && <span className="nav-indicator"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="status-dot"/><div><strong>Demo environment</strong><span>Model API not connected</span></div></div>
      <div className="sidebar-version"><span>FIELD NOTE 01</span><span>v1.0.0</span></div>
    </aside>
  </>;
}
