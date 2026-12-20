export function StatCard({ icon:Icon, label, value, change, tone='navy' }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{Icon && <Icon size={20}/>}</div><div><span>{label}</span><strong>{value}</strong>{change && <small>{change}</small>}</div></div>
}

export function StatusBadge({ status }) {
  const cls = status.toLowerCase().replaceAll(' ','-')
  return <span className={`status-badge ${cls}`}>{status}</span>
}

export function PageHeader({ title, subtitle, action }) {
  return <div className="page-header"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action}</div>
}

export function EmptyState({ icon:Icon, title, text }) {
  return <div className="empty-state">{Icon && <Icon size={36}/>}<h3>{title}</h3><p>{text}</p></div>
}
