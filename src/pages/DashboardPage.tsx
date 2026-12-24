import { useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchFederalOverview } from '../api/overview.api';
import { KpiGrid } from '../components/KpiGrid';
import { LoadStatus } from '../components/LoadStatus';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { FederalOverview, Language } from '../types';
import { formatCompactEtb, formatCount, formatLongDate } from '../utils/format';
import { percentFilled } from '../utils/reportTable';

export function DashboardPage({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].overview;
  const { state, retry } = useLoad(fetchFederalOverview);
  const [today] = useState(() => new Date());

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.allRegions} · {t.today}, {formatLongDate(today, lang)}</p>
        </div>
      </div>
      {state.phase === 'ready' ? (
        <OverviewContent overview={state.data} lang={lang} />
      ) : (
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      )}
    </div>
  );
}

function OverviewContent({ overview, lang }: { overview: FederalOverview; lang: Language }) {
  const { overview: t, reports: { columns: c } } = TRANSLATIONS[lang];
  const { today, regions, corridors } = overview;

  return (
    <>
      <KpiGrid
        items={[
          { label: t.departures, value: formatCount(today.departures), hint: t.departuresHint(today.interRegional) },
          { label: t.seatsSold, value: formatCount(today.seatsSold), hint: t.seatsSoldHint(percentFilled(today)) },
          { label: t.revenue, value: `ETB ${formatCompactEtb(today.revenueEtb)}`, hint: t.revenueHint },
          { label: t.activeManagers, value: formatCount(overview.activeManagers), hint: t.activeManagersHint(overview.suspendedManagers) },
        ]}
      />

      <section className="card section-card" aria-labelledby="regions-title">
        <div className="section-card-head">
          <h2 id="regions-title" className="section-title">{t.regionsTitle}</h2>
          <Link to="/regional-managers" className="btn-link">{t.viewManagers}</Link>
        </div>
        {regions.length === 0 ? (
          <p className="state-message">{t.regionsEmpty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="regions-title" className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th scope="col">{c.region}</th>
                  <th scope="col" className="numeric">{c.activeManagers}</th>
                  <th scope="col" className="numeric">{c.departures}</th>
                  <th scope="col" className="numeric">{c.interRegional}</th>
                  <th scope="col" className="numeric">{c.seatsSold}</th>
                  <th scope="col" className="numeric">{c.occupancy}</th>
                  <th scope="col" className="numeric">{c.revenueEtb}</th>
                </tr>
              </thead>
              <tbody>
                {regions.map((r) => (
                  <tr key={r.regionId}>
                    <td>{r.region}</td>
                    <td className="numeric">{r.activeManagers}</td>
                    <td className="numeric">{formatCount(r.departures)}</td>
                    <td className="numeric">{formatCount(r.interRegional)}</td>
                    <td className="numeric">{formatCount(r.seatsSold)}</td>
                    <td className="numeric">{percentFilled(r)}</td>
                    <td className="numeric">{formatCount(r.revenueEtb)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card section-card" aria-labelledby="corridors-title">
        <div className="section-card-head">
          <div>
            <h2 id="corridors-title" className="section-title">{t.corridorsTitle}</h2>
            <p className="page-subtitle">{t.corridorsSubtitle}</p>
          </div>
          <Link to="/reports" className="btn-link">{t.viewReports}</Link>
        </div>
        {corridors.length === 0 ? (
          <p className="state-message">{t.corridorsEmpty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="corridors-title" className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th scope="col">{c.from}</th>
                  <th scope="col">{c.to}</th>
                  <th scope="col" className="numeric">{c.departures}</th>
                  <th scope="col" className="numeric">{c.seatsSold}</th>
                  <th scope="col" className="numeric">{c.revenueEtb}</th>
                </tr>
              </thead>
              <tbody>
                {corridors.map((row) => (
                  <tr key={`${row.from}|${row.to}`}>
                    <td>{row.from}</td>
                    <td>{row.to}</td>
                    <td className="numeric">{formatCount(row.departures)}</td>
                    <td className="numeric">{formatCount(row.seatsSold)}</td>
                    <td className="numeric">{formatCount(row.revenueEtb)}</td>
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
