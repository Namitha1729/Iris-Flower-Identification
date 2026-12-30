export default function MetricCard({ label, value, note, icon: Icon, muted = false }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span>{Icon && <Icon size={17}/>}</div><div className={`metric-value ${muted ? 'metric-muted' : ''}`}>{value}</div><div className="metric-note">{note}</div></div>;
}
