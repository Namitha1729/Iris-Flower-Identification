import { Download, History as HistoryIcon, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { species } from '../data/iris';

export default function History({ history, onClear }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => history.filter((item) => `${item.id} ${item.species} ${item.date}`.toLowerCase().includes(query.toLowerCase())), [history, query]);
  const exportCsv = () => {
    const rows = [['ID','Species','Date','Sepal length','Sepal width','Petal length','Petal width','Source'], ...filtered.map((item) => [item.id, item.species, item.date, ...(item.measurements || []), item.demo ? 'Demo' : 'API'])];
    const csv = rows.map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"','""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = 'iris-prediction-history.csv'; link.click(); URL.revokeObjectURL(url);
  };
  return <div className="page-enter"><div className="page-intro"><div><div className="eyebrow">OBSERVATION LOG / 03</div><h1>Specimen <em>history.</em></h1><p>A record of identification sessions in this browser.</p></div><div className="history-actions"><button className="button-quiet" onClick={exportCsv} disabled={!filtered.length}><Download size={15}/> Export CSV</button><button className="button-quiet danger-quiet" onClick={onClear} disabled={!history.length}><Trash2 size={15}/> Clear log</button></div></div>
    <section className="history-panel"><div className="history-toolbar"><div className="history-count"><HistoryIcon size={17}/><strong>{history.length} observations</strong><span>LOCAL SESSION</span></div><label className="search-box"><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records…" aria-label="Search prediction history"/></label></div>
    {filtered.length ? <div className="table-scroll"><table className="history-table"><thead><tr><th>RECORD</th><th>IDENTIFIED SPECIES</th><th>MEASUREMENTS · CM</th><th>DATE</th><th>SOURCE</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td className="record-id">{item.id}</td><td><div className="history-species"><span className="species-swatch" style={{ background: species[item.key]?.color || '#9baa91' }}/><strong>{item.species}</strong></div></td><td className="measurements-cell">{item.values}</td><td>{item.date}</td><td><span className="source-pill">{item.demo ? 'DEMO' : 'API'}</span></td></tr>)}</tbody></table></div> : <div className="history-empty"><HistoryIcon size={26}/><h3>{query ? 'No matching observations' : 'Your log is clear.'}</h3><p>{query ? 'Try another species name or record ID.' : 'Completed identifications will be recorded here during this session.'}</p></div>}
    <div className="history-footnote">History is stored in memory for this session only. Refreshing the page clears the log.</div></section>
  </div>;
}
