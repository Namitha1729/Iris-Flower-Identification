import { useEffect, useState } from 'react';
import { Activity, Database, Info, Network, ShieldCheck } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import { datasetSummary } from '../data/iris';
import { getHealth, getModelInfo } from '../services/api';

export default function Insights() {
  const [health, setHealth] = useState('checking');
  const [modelInfo, setModelInfo] = useState(null);
  useEffect(() => { let active = true; Promise.allSettled([getHealth(), getModelInfo()]).then(([h, m]) => { if (!active) return; setHealth(h.status === 'fulfilled' ? (h.value.status || 'connected') : 'unavailable'); setModelInfo(m.status === 'fulfilled' ? m.value : null); }); return () => { active = false; }; }, []);
  const metrics = [
    { label: 'Dataset observations', value: '150', note: 'Verified dataset structure', icon: Database },
    { label: 'Species classes', value: '3', note: 'Balanced: 50 per class', icon: Network },
    { label: 'Input dimensions', value: '4', note: 'Sepal and petal measures', icon: Activity },
    { label: 'Model accuracy', value: modelInfo?.accuracy != null ? `${(Number(modelInfo.accuracy) * (Number(modelInfo.accuracy) <= 1 ? 100 : 1)).toFixed(1)}%` : '—', note: modelInfo?.accuracy != null ? 'Reported by connected API' : 'Awaiting verified backend metric', icon: ShieldCheck, muted: modelInfo?.accuracy == null },
  ];
  const matrix = modelInfo?.confusion_matrix;
  return <div className="page-enter"><div className="page-intro"><div><div className="eyebrow">MODEL NOTEBOOK / 02</div><h1>Understand the <em>model.</em></h1><p>Dataset composition, classifier status and evaluation evidence.</p></div><div className={`connection-chip ${health === 'connected' ? 'connected' : ''}`}><i/> API {health === 'checking' ? 'CHECKING' : health.toUpperCase()}</div></div>
    <div className="metric-grid insights-metrics">{metrics.map((m) => <MetricCard key={m.label} {...m}/>)}</div>
    <section className="insight-grid"><div className="insight-card dataset-card"><div className="card-overline">01 / DATASET PROFILE</div><h2>Fisher's Iris dataset</h2><p className="card-description">A classic multivariate dataset containing three Iris species, measured across four continuous features.</p><div className="distribution-title"><strong>Class distribution</strong><span>150 TOTAL SAMPLES</span></div>{[['Iris setosa',50,'#7f9d9a'],['Iris versicolor',50,'#8c88a9'],['Iris virginica',50,'#a68c9d']].map(([name, count, color]) => <div className="distribution-row" key={name}><div><span>{name}</span><b>{count}</b></div><div className="distribution-track"><span style={{ width: `${count / 150 * 100}%`, background: color }}/></div></div>)}<div className="dataset-foot"><span>FEATURES</span><strong>4 continuous variables</strong></div></div>
      <div className="insight-card evaluation-card"><div className="card-overline">02 / EVALUATION</div><h2>Confusion matrix</h2><p className="card-description">Compare predicted labels against true labels on the held-out evaluation set.</p>{Array.isArray(matrix) && matrix.length === 3 ? <div className="matrix-wrap"><div className="matrix-axis">PREDICTED →</div><table className="confusion-table"><thead><tr><th>ACTUAL ↓</th><th>Setosa</th><th>Versicolor</th><th>Virginica</th></tr></thead><tbody>{matrix.map((row, i) => <tr key={i}><th>{['Setosa','Versicolor','Virginica'][i]}</th>{row.map((cell, j) => <td className={i === j ? 'matrix-diagonal' : ''} key={j}>{cell}</td>)}</tr>)}</tbody></table></div> : <div className="no-matrix"><div className="matrix-placeholder"><span>—</span><span>—</span><span>—</span><span>—</span><span>—</span><span>—</span><span>—</span><span>—</span><span>—</span></div><strong>Evaluation data not available</strong><p>Connect the FastAPI model-info endpoint to display the real confusion matrix. No sample scores are shown as model results.</p></div>}<div className="evaluation-foot"><Info size={15}/><span>Evaluation metrics are intentionally blank until supplied by the trained model.</span></div></div></section>
    <section className="method-card"><div className="method-icon"><Network size={21}/></div><div><div className="card-overline">03 / CLASSIFIER CONFIGURATION</div><h2>K-Nearest Neighbors</h2><p>Expected frontend configuration: K = 5 neighbours, four numeric input features. Confirm the actual preprocessing, distance metric and training settings through the connected model metadata.</p></div><div className="config-list"><span>ALGORITHM <b>KNN</b></span><span>NEIGHBORS <b>5 · DEMO DEFAULT</b></span><span>SCALING <b>BACKEND-DEFINED</b></span></div></section>
  </div>;
}
