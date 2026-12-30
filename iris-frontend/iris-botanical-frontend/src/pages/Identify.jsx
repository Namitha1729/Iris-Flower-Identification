import { useState } from 'react';
import { ArrowRight, RotateCcw, Ruler, Sparkles } from 'lucide-react';
import PredictionResult from '../components/PredictionResult';
import { predictFlower } from '../services/api';

const fields = [
  { name: 'sepal_length', label: 'Sepal length', part: 'SEPAL', hint: 'Length of the outer floral structure', placeholder: 'e.g. 5.1' },
  { name: 'sepal_width', label: 'Sepal width', part: 'SEPAL', hint: 'Width of the outer floral structure', placeholder: 'e.g. 3.5' },
  { name: 'petal_length', label: 'Petal length', part: 'PETAL', hint: 'Length of the coloured petal', placeholder: 'e.g. 1.4' },
  { name: 'petal_width', label: 'Petal width', part: 'PETAL', hint: 'Width of the coloured petal', placeholder: 'e.g. 0.2' },
];
const empty = { sepal_length: '', sepal_width: '', petal_length: '', petal_width: '' };

export default function Identify({ onSaveHistory }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const update = (name, value) => { setValues((current) => ({ ...current, [name]: value })); setErrors((current) => ({ ...current, [name]: '' })); setApiError(''); };
  const validate = () => {
    const next = {};
    fields.forEach(({ name, label }) => {
      const value = values[name].trim();
      if (!value) next[name] = 'A measurement is required.';
      else if (!Number.isFinite(Number(value))) next[name] = 'Enter a valid number.';
      else if (Number(value) <= 0) next[name] = 'Value must be greater than zero.';
      else if (Number(value) > 10) next[name] = 'Enter a value up to 10 cm.';
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true); setApiError(''); setResult(null);
    try {
      const payload = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
      const data = await predictFlower(payload);
      setResult(data);
      onSaveHistory(data, payload);
    } catch (error) { setApiError(error.message || 'Unable to complete prediction.'); }
    finally { setLoading(false); }
  };
  const reset = () => { setValues(empty); setErrors({}); setResult(null); setApiError(''); };
  const fillExample = () => { setValues({ sepal_length: '5.1', sepal_width: '3.5', petal_length: '1.4', petal_width: '0.2' }); setErrors({}); setResult(null); setApiError(''); };

  return <div className="page-enter"><div className="page-intro"><div><div className="eyebrow">SPECIMEN WORKBENCH / 01</div><h1>Identify a <em>flower.</em></h1><p>Record four morphological measurements to classify an Iris specimen.</p></div><div className="unit-chip"><Ruler size={15}/> ALL MEASUREMENTS IN CM</div></div>
    <div className="identify-layout"><section className="form-panel"><div className="panel-heading"><div><span className="panel-index">A — MORPHOLOGY</span><h2>Specimen measurements</h2></div><span className="required-note">* REQUIRED</span></div><form onSubmit={submit} noValidate><div className="field-grid">{fields.map((field, index) => <div className="measurement-field" key={field.name}><div className="field-top"><label htmlFor={field.name}>{field.label}<span>*</span></label><span className="field-part">{field.part} · 0{index + 1}</span></div><div className={`input-wrap ${errors[field.name] ? 'input-error' : ''}`}><input id={field.name} type="number" inputMode="decimal" min="0.1" max="10" step="0.1" placeholder={field.placeholder} value={values[field.name]} onChange={(e) => update(field.name, e.target.value)} aria-invalid={!!errors[field.name]} aria-describedby={`${field.name}-hint ${field.name}-error`}/><span>cm</span></div><p id={`${field.name}-hint`} className="field-hint">{field.hint}</p>{errors[field.name] && <p id={`${field.name}-error`} className="field-error">{errors[field.name]}</p>}</div>)}</div><div className="form-actions"><button className="button-primary" type="submit" disabled={loading}>{loading ? <><span className="spinner"/> Analysing specimen…</> : <>Run identification <ArrowRight size={16}/></>}</button><button className="button-quiet" type="button" onClick={reset}><RotateCcw size={15}/> Reset</button></div>{apiError && <div className="form-alert" role="alert">{apiError}</div>}</form><div className="example-callout"><Sparkles size={16}/><div><strong>New to the measurements?</strong><span>Load a known Setosa sample to explore the interface.</span></div><button type="button" onClick={fillExample}>Load example</button></div></section>
    <aside className="result-panel"><div className="panel-heading"><div><span className="panel-index">B — CLASSIFICATION</span><h2>Prediction report</h2></div><span className="live-indicator"><i/> {result ? 'UPDATED' : 'STANDBY'}</span></div><PredictionResult result={result}/></aside></div>
    <div className="privacy-note"><span>FIELD PROTOCOL</span><p>Measurements are processed in this browser demo. No specimen data is transmitted to a server while mock mode is enabled.</p></div>
  </div>;
}
