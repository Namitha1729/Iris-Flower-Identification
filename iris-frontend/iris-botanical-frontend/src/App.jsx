import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Overview from './pages/Overview';
import Identify from './pages/Identify';
import Insights from './pages/Insights';
import History from './pages/History';
import './styles.css';

export default function App() {
  const [active, setActive] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const navigate = (page) => { setActive(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const saveHistory = (result, measurements) => {
    const key = typeof result.prediction === 'string' ? result.prediction.toLowerCase().replace('iris ', '') : result.prediction;
    const date = new Date();
    const item = { id: `IR-${String(Date.now()).slice(-6)}`, key, species: `Iris ${key}`, date: date.toLocaleString([], { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }), measurements: Object.values(measurements), values: Object.values(measurements).map((n) => Number(n).toFixed(1)).join(' / '), demo: !!result.demo };
    setHistory((current) => [item, ...current]);
  };
  return <div className="app-shell"><Sidebar active={active} onNavigate={navigate} open={sidebarOpen} setOpen={setSidebarOpen}/><main className="main-area"><Topbar active={active}/><div className="content-wrap">{active === 'overview' && <Overview onNavigate={navigate}/>}{active === 'identify' && <Identify onSaveHistory={saveHistory}/>}{active === 'insights' && <Insights/>}{active === 'history' && <History history={history} onClear={() => setHistory([])}/>}</div><footer className="app-footer"><span>IRIS / LAB <i>—</i> BOTANICAL INTELLIGENCE</span><span>AN EXPLORATION IN APPLIED CLASSIFICATION</span></footer></main></div>;
}
