import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchAuditEntries } from '../api/audit.api';
import { EmptyPanel } from '../components/EmptyPanel';
import { FilterSelect } from '../components/FilterSelect';
import { LoadStatus } from '../components/LoadStatus';
import { PeriodModal } from '../components/PeriodModal';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { AuditAction, AuditEntry, Language } from '../types';
import { downloadCsv } from '../utils/csv';
import { isIsoDate, lastSevenDays } from '../utils/dates';
import { formatPeriod } from '../utils/format';

const PAGE_SIZE = 50;
const NO_FILTERS = { actor: '', entityType: '', channel: '', record: '' };

const BADGE_CLASS: Record<AuditAction, string> = {
  CREATE: 'badge-boarding',
  UPDATE: 'badge-boarding',
  APPROVE: 'badge-approved',
  RESTORE: 'badge-approved',
  REJECT: 'badge-rejected',
  FLAG: 'badge-flagged',
  CORRECT: 'badge-pending',
  REVIEW: 'badge-pending',
  DEACTIVATE: 'badge-deactivated',
};

function describeChange({ oldValue, newValue }: AuditEntry): string {
  return oldValue ? `${oldValue} → ${newValue}` : newValue;
}

/** Read-only. Values are always shown as text, so markup typed into any Safar app cannot run here. */
export function AuditLogsPage({ lang }: { lang: Language }) {
  const { audit: t, filters: f } = TRANSLATIONS[lang];
  const [params] = useSearchParams();
  const [period, setPeriod] = useState(() => {
    const [from, to] = [params.get('from'), params.get('to')];
    return isIsoDate(from) && isIsoDate(to) && from <= to ? { from, to } : lastSevenDays();
  });
  const [filters, setFilters] = useState(() => ({ ...NO_FILTERS, record: params.get('record') ?? '' }));
  const [choosingPeriod, setChoosingPeriod] = useState(false);
  const [shownCount, setShownCount] = useState(PAGE_SIZE);
  const loadEntries = useCallback(() => fetchAuditEntries(period.from, period.to), [period]);
  const { state, retry } = useLoad(loadEntries);

  const updateFilters = (change: Partial<typeof NO_FILTERS>) => {
    setFilters((current) => ({ ...current, ...change }));
    setShownCount(PAGE_SIZE);
  };

  const intro = (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>
      </div>
      <p className="info-banner">{t.banner}</p>
    </>
  );

  if (state.phase !== 'ready') {
    return (
      <div>
        {intro}
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      </div>
    );
  }

  const entries = state.data;
  const record = filters.record.trim().toLowerCase();
  const matching = entries.filter(
    (entry) =>
      (!filters.actor || entry.actor === filters.actor) &&
      (!filters.entityType || entry.entityType === filters.entityType) &&
      (!filters.channel || entry.channel === filters.channel) &&
      (!record || entry.entityId.toLowerCase().includes(record)),
  );
  // The chosen value stays listed even when the new period has no entry for it.
  const optionsFor = (key: 'actor' | 'entityType' | 'channel') =>
    [...new Set([...entries.map((entry) => entry[key]), filters[key]])]
      .filter(Boolean)
      .sort()
      .map((value) => ({ value, label: value }));

  const handleExport = () =>
    downloadCsv(`safar-audit-log_${period.from}_${period.to}.csv`, [
      [t.timestamp, t.actor, t.action, t.entity, t.recordId, t.oldValue, t.newValue, t.reason, t.channel],
      ...matching.map((e) => [
        e.timestamp, e.actor, e.action, e.entityType, e.entityId, e.oldValue, e.newValue, e.reason ?? '', e.channel,
      ]),
    ]);

  return (
    <div>
      {intro}

      <div className="card filter-bar" role="group" aria-label={f.label}>
        <button type="button" className="filter-pill filter-pill-on filter-period" onClick={() => setChoosingPeriod(true)}>
          {f.period}: {formatPeriod(period.from, period.to, lang)}
        </button>
        <FilterSelect id="audit-actor" label={t.actor} allLabel={t.allActors} options={optionsFor('actor')} value={filters.actor} onChange={(actor) => updateFilters({ actor })} />
        <FilterSelect id="audit-entity" label={t.entity} allLabel={t.allEntities} options={optionsFor('entityType')} value={filters.entityType} onChange={(entityType) => updateFilters({ entityType })} />
        <FilterSelect id="audit-channel" label={t.channel} allLabel={t.allChannels} options={optionsFor('channel')} value={filters.channel} onChange={(channel) => updateFilters({ channel })} />
        <input
          id="audit-record"
          type="search"
          className="filter-pill"
          aria-label={t.recordId}
          placeholder={t.recordPlaceholder}
          value={filters.record}
          onChange={(e) => updateFilters({ record: e.target.value })}
        />
        <p className="filter-note">{t.appendOnly}</p>
      </div>

      {matching.length === 0 ? (
        <EmptyPanel title={t.emptyTitle} text={t.emptyText(formatPeriod(period.from, period.to, lang, 'long'))} />
      ) : (
        <section className="card panel" aria-labelledby="audit-title">
          <div className="panel-heading">
            <div>
              <h2 id="audit-title" className="panel-title">{t.tableTitle}</h2>
              <p className="panel-subtitle">{t.tableSubtitle}</p>
            </div>
            <button type="button" className="btn btn-outline" onClick={handleExport}>{t.exportLog}</button>
          </div>
          <div tabIndex={0} role="region" aria-labelledby="audit-title" className="table-wrapper panel-table">
            <table className="table-compact">
              <thead>
                <tr>
                  <th scope="col">{t.timestamp}</th>
                  <th scope="col">{t.actor}</th>
                  <th scope="col">{t.action}</th>
                  <th scope="col">{t.entity}</th>
                  <th scope="col">{t.change}</th>
                  <th scope="col">{t.channel}</th>
                </tr>
              </thead>
              <tbody>
                {matching.slice(0, shownCount).map((entry) => (
                  <tr key={entry.id}>
                    <td className="mono">{entry.timestamp}</td>
                    <td>{entry.actor}</td>
                    <td><span className={`badge ${BADGE_CLASS[entry.action]}`}>{entry.action}</span></td>
                    <td className="mono">{entry.entityType} / {entry.entityId}</td>
                    <td className="audit-change">
                      <span className="mono">{describeChange(entry)}</span>
                      {entry.reason && <span className="audit-reason">{entry.reason}</span>}
                    </td>
                    <td className="mono">{entry.channel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="table-footer">
            <p>{t.showing(Math.min(shownCount, matching.length), matching.length)}</p>
            {matching.length > shownCount && (
              <button type="button" className="btn btn-outline" onClick={() => setShownCount((n) => n + PAGE_SIZE)}>{t.showMore}</button>
            )}
          </div>
        </section>
      )}

      {choosingPeriod && (
        <PeriodModal
          from={period.from}
          to={period.to}
          lang={lang}
          onClose={() => setChoosingPeriod(false)}
          onApply={(from, to) => {
            setPeriod({ from, to });
            setShownCount(PAGE_SIZE);
            setChoosingPeriod(false);
          }}
        />
      )}
    </div>
  );
}
