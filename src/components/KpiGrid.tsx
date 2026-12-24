interface KpiGridProps {
  items: { label: string; value: string; hint?: string }[];
}

export function KpiGrid({ items }: KpiGridProps) {
  return (
    <div className="kpi-grid">
      {items.map(({ label, value, hint }) => (
        <div key={label} className="card kpi-card">
          <div className="kpi-label">{label}</div>
          <div className="kpi-value">{value}</div>
          {hint && <div className="kpi-hint">{hint}</div>}
        </div>
      ))}
    </div>
  );
}
