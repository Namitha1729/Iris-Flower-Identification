import { Check, FlaskConical } from 'lucide-react';
import FlowerArt from './FlowerArt';
import { species } from '../data/iris';

export default function PredictionResult({ result }) {
  if (!result) return <div className="result-empty"><div className="empty-icon"><FlaskConical size={23}/></div><span className="eyebrow">AWAITING SPECIMEN</span><h3>Your result will appear here</h3><p>Enter the four floral measurements and run an identification to view the predicted class and KNN neighbour votes.</p><div className="empty-rule"/><span className="mono-note">NO PREDICTION IN THIS SESSION</span></div>;
  const key = typeof result.prediction === 'string' ? result.prediction.toLowerCase().replace('iris ', '') : result.prediction;
  const item = species[key] || species.versicolor;
  const votes = result.votes || result.class_votes || {};
  const total = Object.values(votes).reduce((sum, value) => sum + Number(value || 0), 0) || 5;
  return <div className="result-filled"><div className="result-kicker"><span><Check size={14}/> IDENTIFICATION COMPLETE</span><span className="mono-note">{result.demo ? 'DEMO RESULT' : 'MODEL RESULT'}</span></div><FlowerArt type={key}/><div className="result-species"><span className="eyebrow">PREDICTED SPECIES</span><h2>{item.name}</h2><p>{item.description}</p></div><div className="vote-heading"><strong>Class-wise KNN votes</strong><span className="mono-note">{total} NEIGHBOURS</span></div>{Object.entries({ setosa: votes.setosa ?? 0, versicolor: votes.versicolor ?? 0, virginica: votes.virginica ?? 0 }).map(([name, count]) => <div className="vote-row" key={name}><div className="vote-label"><span>{species[name].name}</span><b>{count}</b></div><div className="vote-track"><div className="vote-fill" style={{ width: `${Math.max(0, Math.min(100, Number(count) / total * 100))}%`, background: species[name].color }}/></div></div>)}{result.demo && <div className="demo-disclaimer">Demo output only. These votes are illustrative and are not produced by a trained KNN model.</div>}</div>;
}
