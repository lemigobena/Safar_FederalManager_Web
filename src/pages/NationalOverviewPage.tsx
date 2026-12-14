import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NationalOverview } from '../types';
import { formatCompactEtb, formatCount } from '../utils/format';

interface NationalOverviewPageProps {
  overview: NationalOverview;
  lang: Language;
}

export function NationalOverviewPage({ overview, lang }: NationalOverviewPageProps) {
  const { overview: t, status } = TRANSLATIONS[lang];
  const kpis = [
    { label: t.approvedDepartures, value: formatCount(overview.approvedDepartures), unit: t.unitToday },
    { label: t.flaggedDepartures, value: formatCount(overview.flaggedDepartures), unit: t.unitToday, alert: true },
    { label: t.faresCollected, value: formatCompactEtb(overview.faresCollectedEtb), unit: 'ETB' },
    { label: t.activeRoutes, value: formatCount(overview.activeRoutes), unit: t.unitNational },
  ];

  return (
    <>
      <div className="kpi-grid">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="card kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-figure">
              <span className={`kpi-value${kpi.alert && overview.flaggedDepartures > 0 ? ' kpi-value-alert' : ''}`}>
                {kpi.value}
              </span>
              <span className="kpi-unit">{kpi.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <section className="card panel" aria-labelledby="activity-title">
        <h2 id="activity-title" className="panel-title">{t.activityTitle}</h2>
        <p className="panel-subtitle">{t.activitySubtitle}</p>
        {overview.activity.length === 0 ? (
          <p className="state-message">{t.empty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="activity-title" className="table-wrapper panel-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t.trip}</th>
                  <th scope="col">{t.route}</th>
                  <th scope="col">{t.station}</th>
                  <th scope="col">{t.plate}</th>
                  <th scope="col">{t.departed}</th>
                  <th scope="col">{t.status}</th>
                </tr>
              </thead>
              <tbody>
                {overview.activity.map((row) => (
                  <tr key={row.tripId}>
                    <td className="mono">{row.tripId}</td>
                    <td>{row.origin} – {row.destination}</td>
                    <td>{row.station}</td>
                    <td className="mono">{row.plateNo}</td>
                    <td className="mono">{row.departedAt}</td>
                    <td>
                      <span className={`badge badge-${row.status.toLowerCase()}`}>
                        {status[row.status]}
                        {row.lockRemaining && ` • ${row.lockRemaining}`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
