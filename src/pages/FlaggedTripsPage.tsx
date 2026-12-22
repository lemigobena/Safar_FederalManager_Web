import { useCallback, useState } from 'react';
import { fetchFlaggedTrips, type FlaggedTrip, type FlagStatus } from '../api/flagged.api';
import type { TripFlag } from '../api/reports.mock';
import { AuditNotice } from '../components/AuditNotice';
import { EmptyPanel } from '../components/EmptyPanel';
import { FilterSelect } from '../components/FilterSelect';
import { FlagStatusBadge } from '../components/FlagStatusBadge';
import { LoadStatus } from '../components/LoadStatus';
import { PeriodModal } from '../components/PeriodModal';
import { TripInspectionModal } from '../components/TripInspectionModal';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { downloadCsv } from '../utils/csv';
import { lastSevenDays } from '../utils/dates';
import { formatCount, formatPeriod } from '../utils/format';

interface FlaggedTripsPageProps {
  lang: Language;
  actorName: string;
}

const NO_FILTERS = { region: '', station: '', flagType: '', status: '' };
const FLAG_TYPES: TripFlag['type'][] = ['unapproved', 'missingData'];
const STATUSES: FlagStatus[] = ['Flagged', 'Corrected', 'FalseAlarm'];

export function FlaggedTripsPage({ lang, actorName }: FlaggedTripsPageProps) {
  const { flagged: t, filters: f } = TRANSLATIONS[lang];
  const [period, setPeriod] = useState(lastSevenDays);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [choosingPeriod, setChoosingPeriod] = useState(false);
  const [inspecting, setInspecting] = useState<FlaggedTrip | null>(null);
  const [reviewedTripId, setReviewedTripId] = useState<string | null>(null);
  const loadTrips = useCallback(() => fetchFlaggedTrips(period.from, period.to), [period]);
  const { state, retry, refresh } = useLoad(loadTrips);

  const header = (
    <div className="page-header">
      <div>
        <h1 className="page-title">{t.title}</h1>
        <p className="page-subtitle">{t.subtitle}</p>
      </div>
    </div>
  );

  if (state.phase !== 'ready') {
    return (
      <div>
        {header}
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      </div>
    );
  }

  const trips = state.data;
  const toOptions = (names: string[]) => [...new Set(names)].sort().map((name) => ({ value: name, label: name }));
  const inRegion = trips.filter((trip) => !filters.region || trip.region === filters.region);
  const visible = inRegion.filter(
    (trip) =>
      (!filters.station || trip.station === filters.station) &&
      (!filters.flagType || trip.flag.type === filters.flagType) &&
      (!filters.status || trip.status === filters.status),
  );
  const countOf = (status: FlagStatus) => formatCount(trips.filter((trip) => trip.status === status).length);
  const kpis = [
    { label: t.kpiFlagged, value: formatCount(trips.length), unit: t.unitNational, tone: ' kpi-value-alert' },
    { label: t.kpiCorrected, value: countOf('Corrected'), unit: t.unitByStation, tone: '' },
    { label: t.kpiAwaiting, value: countOf('Flagged'), unit: t.unitOpen, tone: ' kpi-value-warning' },
  ];

  const handleExport = () =>
    downloadCsv(`safar-flagged-departures_${period.from}_${period.to}.csv`, [
      [t.trip, f.route, f.region, f.station, t.plate, t.driverNid, t.departed, t.flagType, t.finding, t.status, t.reviewsTitle],
      ...visible.map((trip) => [
        trip.tripId,
        trip.route,
        trip.region,
        trip.station,
        trip.plateNo,
        trip.driverNid,
        `${trip.date} ${trip.time}`,
        t.flagTypes[trip.flag.type],
        trip.flag.finding,
        t.statuses[trip.status],
        trip.reviews.map((r) => `${r.at} ${r.by}: ${t.outcomes[r.outcome]} - ${r.note}`).join('\n'),
      ]),
    ]);

  return (
    <div>
      {header}

      {reviewedTripId && (
        <AuditNotice
          message={t.reviewed(reviewedTripId)}
          entry={`Audit_Logs · REVIEW · Trips / ${reviewedTripId} · actor ${actorName} · Web`}
        />
      )}

      <div className="card filter-bar" role="group" aria-label={f.label}>
        <button type="button" className="filter-pill filter-pill-on filter-period" onClick={() => setChoosingPeriod(true)}>
          {f.period}: {formatPeriod(period.from, period.to, lang)}
        </button>
        <FilterSelect
          id="flag-region"
          label={f.region}
          allLabel={f.allRegions}
          options={toOptions([...trips.map((trip) => trip.region), filters.region].filter(Boolean))}
          value={filters.region}
          onChange={(region) => setFilters((current) => ({ ...current, region, station: '' }))}
        />
        <FilterSelect
          id="flag-station"
          label={f.station}
          allLabel={f.allStations}
          options={toOptions([...inRegion.map((trip) => trip.station), filters.station].filter(Boolean))}
          value={filters.station}
          onChange={(station) => setFilters((current) => ({ ...current, station }))}
        />
        <FilterSelect
          id="flag-type"
          label={t.flagType}
          allLabel={t.allFlagTypes}
          options={FLAG_TYPES.map((type) => ({ value: type, label: t.flagTypes[type] }))}
          value={filters.flagType}
          onChange={(flagType) => setFilters((current) => ({ ...current, flagType }))}
        />
        <FilterSelect
          id="flag-status"
          label={t.status}
          allLabel={t.allStatuses}
          options={STATUSES.map((status) => ({ value: status, label: t.statuses[status] }))}
          value={filters.status}
          onChange={(status) => setFilters((current) => ({ ...current, status }))}
        />
      </div>

      {trips.length === 0 ? (
        <EmptyPanel title={t.emptyTitle} text={t.emptyText(formatPeriod(period.from, period.to, lang, 'long'))} />
      ) : (
        <>
          <div className="kpi-grid kpi-grid-compact">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="card kpi-card">
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-figure">
                  <span className={`kpi-value${kpi.tone}`}>{kpi.value}</span>
                  <span className="kpi-unit">{kpi.unit}</span>
                </div>
              </div>
            ))}
          </div>

          <section className="card panel" aria-labelledby="flagged-title">
            <div className="panel-heading">
              <div>
                <h2 id="flagged-title" className="panel-title">{t.tableTitle}</h2>
                <p className="panel-subtitle">{t.tableSubtitle}</p>
              </div>
              <button type="button" className="btn btn-outline" disabled={visible.length === 0} onClick={handleExport}>
                {t.exportList}
              </button>
            </div>
            {visible.length === 0 ? (
              <p className="state-message" role="status">{f.noMatch}</p>
            ) : (
              <div tabIndex={0} role="region" aria-labelledby="flagged-title" className="table-wrapper panel-table">
                <table className="table-compact">
                  <thead>
                    <tr>
                      <th scope="col">{t.trip}</th>
                      <th scope="col">{f.route}</th>
                      <th scope="col">{f.station}</th>
                      <th scope="col">{t.plate}</th>
                      <th scope="col">{t.driverNid}</th>
                      <th scope="col">{t.departed}</th>
                      <th scope="col">{t.flagType}</th>
                      <th scope="col">{t.status}</th>
                      <th scope="col"><span className="sr-only">{t.actions}</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((trip) => (
                      <tr key={trip.tripId}>
                        <td className="mono">{trip.tripId}</td>
                        <td>{trip.route}</td>
                        <td>{trip.station}</td>
                        <td className="mono">{trip.plateNo}</td>
                        <td className="mono">{trip.driverNid}</td>
                        <td className="mono">{trip.date} {trip.time}</td>
                        <td>{t.flagTypes[trip.flag.type]}</td>
                        <td><FlagStatusBadge status={trip.status} lang={lang} /></td>
                        <td>
                          <button type="button" className="btn-link" aria-label={`${t.inspect}: ${trip.tripId}`} onClick={() => setInspecting(trip)}>
                            {t.inspect}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      {choosingPeriod && (
        <PeriodModal
          from={period.from}
          to={period.to}
          lang={lang}
          onClose={() => setChoosingPeriod(false)}
          onApply={(from, to) => {
            setPeriod({ from, to });
            setReviewedTripId(null);
            setChoosingPeriod(false);
          }}
        />
      )}
      {inspecting && (
        <TripInspectionModal
          trip={inspecting}
          lang={lang}
          actorName={actorName}
          onClose={() => setInspecting(null)}
          onReviewed={() => {
            setReviewedTripId(inspecting.tripId);
            setInspecting(null);
            refresh();
          }}
        />
      )}
    </div>
  );
}
