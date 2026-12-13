import type { OfficialRoute, RegionalManagerAccount } from '../types';

export function DashboardPage({
  regionalManagers,
  routes,
}: {
  regionalManagers: RegionalManagerAccount[];
  routes: OfficialRoute[];
}) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">National Intercity Command Overview</h1>
          <p className="page-subtitle">Ministry of Logistics real-time oversight across all regional bureaus</p>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="card"><div className="kpi-label">Active Regions</div><div className="kpi-value">{regionalManagers.length}</div></div>
        <div className="card"><div className="kpi-label">Official Routes</div><div className="kpi-value">{routes.length}</div></div>
        <div className="card"><div className="kpi-label">Departures Today</div><div className="kpi-value">312</div></div>
        <div className="card"><div className="kpi-label">National Compliance</div><div className="kpi-value">98.2%</div></div>
      </div>
    </div>
  );
}
