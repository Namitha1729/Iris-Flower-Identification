import { ArrowUpRight, CircleHelp } from 'lucide-react';
export default function Topbar({ active }) {
  const titles = { overview: 'Overview', identify: 'Flower identification', insights: 'Model insights', history: 'Prediction history' };
  return <header className="topbar"><div className="breadcrumb"><span>IRIS / LAB</span><b>/</b><strong>{titles[active]}</strong></div><div className="topbar-right"><span className="environment-pill"><i/> MOCK DATA</span><button className="icon-button" title="About this project" onClick={() => document.getElementById('project-note')?.scrollIntoView({ behavior: 'smooth' })}><CircleHelp size={18}/></button><a className="topbar-link" href="https://scikit-learn.org/stable/modules/neighbors.html" target="_blank" rel="noreferrer">KNN method <ArrowUpRight size={14}/></a></div></header>;
}
