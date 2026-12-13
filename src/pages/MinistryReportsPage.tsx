import { MINISTRY_REPORTS } from '../api/reports.api';

export function MinistryReportsPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">7 Ministry Reports</h1>
          <p className="page-subtitle">Standardized national transport &amp; compliance reports</p>
        </div>
      </div>
      <div className="kpi-grid">
        {MINISTRY_REPORTS.map((rep) => (
          <div key={rep.id} className="card">
            <div className="kpi-label">{rep.id} &bull; {rep.period}</div>
            <h2 style={{ fontSize: '1rem', margin: '6px 0' }}>{rep.title}</h2>
            <p style={{ fontSize: '0.86rem', color: '#475569' }}>{rep.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
