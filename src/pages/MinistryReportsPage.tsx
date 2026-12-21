import { useCallback, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  fetchReport,
  fetchReportScope,
  REPORT_TYPES,
  type ReportFilters,
  type ReportGrouping,
  type ReportType,
} from '../api/reports.api';
import { EmptyPanel } from '../components/EmptyPanel';
import { FilterSelect } from '../components/FilterSelect';
import { LoadStatus } from '../components/LoadStatus';
import { PeriodModal } from '../components/PeriodModal';
import { PrintableReport } from '../components/PrintableReport';
import { ReportViewModal } from '../components/ReportViewModal';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { downloadCsv } from '../utils/csv';
import { lastSevenDays } from '../utils/dates';
import { formatLongDate, formatPeriod } from '../utils/format';
import { buildReportTable, type ReportTable } from '../utils/reportTable';

interface MinistryReportsPageProps {
  lang: Language;
  actorName: string;
}

type ExportStatus = { type: ReportType; phase: 'working' | 'empty' | 'failed' };

const GROUPINGS: ReportGrouping[] = ['day', 'week', 'month'];

function toFileName(type: ReportType, { from, to }: ReportFilters): string {
  return `safar-${type.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}_${from}_${to}`;
}

export function MinistryReportsPage({ lang, actorName }: MinistryReportsPageProps) {
  const { reports: t, filters: f } = TRANSLATIONS[lang];
  const [filters, setFilters] = useState<ReportFilters>(() => ({ ...lastSevenDays(), region: '', station: '', route: '' }));
  const [grouping, setGrouping] = useState<ReportGrouping>('day');
  const [choosingPeriod, setChoosingPeriod] = useState(false);
  const [exportStatus, setExportStatus] = useState<ExportStatus | null>(null);
  const [viewing, setViewing] = useState<{ type: ReportType; table: ReportTable } | null>(null);
  const [printing, setPrinting] = useState<{ type: ReportType; table: ReportTable; generatedAt: Date } | null>(null);
  const loadScope = useCallback(() => fetchReportScope(filters), [filters]);
  const { state, retry } = useLoad(loadScope);

  const updateFilters = (change: Partial<ReportFilters>) => {
    setFilters((current) => ({ ...current, ...change }));
    setExportStatus(null);
  };

  const printReport = (type: ReportType, table: ReportTable) => {
    const pageTitle = document.title;
    window.addEventListener('afterprint', () => {
      document.title = pageTitle;
      setPrinting(null);
    }, { once: true });
    // The report must be on the page before the print window opens.
    flushSync(() => setPrinting({ type, table, generatedAt: new Date() }));
    document.title = toFileName(type, filters);
    window.print();
  };

  const handleOpen = async (type: ReportType, output: 'view' | 'csv' | 'pdf') => {
    setExportStatus({ type, phase: 'working' });
    try {
      const rows = await fetchReport(type, filters, grouping);
      if (rows.length === 0) {
        setExportStatus({ type, phase: 'empty' });
        return;
      }
      setExportStatus(null);
      const table = buildReportTable(type, rows, lang);
      if (output === 'view') setViewing({ type, table });
      else if (output === 'csv') downloadCsv(`${toFileName(type, filters)}.csv`, [table.headers, ...table.values]);
      else printReport(type, table);
    } catch {
      setExportStatus({ type, phase: 'failed' });
    }
  };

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

  const { stationRoutes, recordCount } = state.data;
  const inRegion = stationRoutes.filter((s) => !filters.region || s.region === filters.region);
  const inStation = inRegion.filter((s) => !filters.station || s.station === filters.station);
  const toOptions = (names: string[]) => [...new Set(names)].map((name) => ({ value: name, label: name }));
  const period = formatPeriod(filters.from, filters.to, lang);
  const place = filters.station || filters.region || t.national;
  const scope = `${t.scope}: ${filters.route ? `${place} · ${filters.route}` : place}`;
  const outputLabels = { view: t.view, csv: t.exportCsv, pdf: t.exportPdf };
  const working = exportStatus?.phase === 'working';

  return (
    <div>
      {header}

      <div className="card filter-bar" role="group" aria-label={f.label}>
        <button type="button" className="filter-pill filter-pill-on filter-period" onClick={() => setChoosingPeriod(true)}>
          {f.period}: {period}
        </button>
        <span className="filter-pill filter-pill-on filter-scope">{scope}</span>
        <FilterSelect
          id="filter-region"
          label={f.region}
          allLabel={f.allRegions}
          options={toOptions(stationRoutes.map((r) => r.region))}
          value={filters.region}
          onChange={(region) => updateFilters({ region, station: '', route: '' })}
        />
        <FilterSelect
          id="filter-station"
          label={f.station}
          allLabel={f.allStations}
          options={toOptions(inRegion.map((r) => r.station))}
          value={filters.station}
          onChange={(station) => updateFilters({ station, route: '' })}
        />
        <FilterSelect
          id="filter-route"
          label={f.route}
          allLabel={f.allRoutes}
          options={toOptions(inStation.map((r) => r.route))}
          value={filters.route}
          onChange={(route) => updateFilters({ route })}
        />
        <p className="filter-note">{t.exportNote}</p>
      </div>

      {recordCount === 0 ? (
        <EmptyPanel title={t.emptyTitle(formatPeriod(filters.from, filters.to, lang, 'long'))} text={t.emptyText} />
      ) : (
        <ul className="report-grid">
          {REPORT_TYPES.map((type, i) => {
            const { title, summary } = t.types[type];
            const status = exportStatus?.type === type ? exportStatus.phase : null;
            return (
              <li key={type} className="card report-card">
                <p className="report-number mono">{t.reportNumber(i + 1)}</p>
                <h2>{title}</h2>
                <p className="report-summary">{summary}</p>
                <div className="report-actions">
                  {(['view', 'csv', 'pdf'] as const).map((output) => (
                    <button
                      key={output}
                      type="button"
                      className="btn btn-outline"
                      aria-label={`${outputLabels[output]}: ${title}`}
                      disabled={working}
                      onClick={() => handleOpen(type, output)}
                    >
                      {outputLabels[output]}
                    </button>
                  ))}
                  {type === 'departuresByStation' && (
                    <select id="report-group" aria-label={t.groupBy} value={grouping} onChange={(e) => setGrouping(e.target.value as ReportGrouping)}>
                      {GROUPINGS.map((g) => <option key={g} value={g}>{t.grouping[g]}</option>)}
                    </select>
                  )}
                </div>
                {status === 'empty' && <p className="report-message" role="status">{f.noMatch}</p>}
                {status === 'failed' && <p className="report-message field-error" role="alert">{t.exportFailed}</p>}
              </li>
            );
          })}
        </ul>
      )}

      {choosingPeriod && (
        <PeriodModal
          from={filters.from}
          to={filters.to}
          lang={lang}
          onClose={() => setChoosingPeriod(false)}
          onApply={(from, to) => {
            updateFilters({ from, to });
            setChoosingPeriod(false);
          }}
        />
      )}
      {viewing && (
        <ReportViewModal
          title={t.types[viewing.type].title}
          subtitle={`${period} · ${scope}`}
          table={viewing.table}
          lang={lang}
          onClose={() => setViewing(null)}
        />
      )}
      {printing && (
        <PrintableReport
          title={t.types[printing.type].title}
          details={[`${f.period}: ${period} · ${scope}`, t.generated(formatLongDate(printing.generatedAt, lang), actorName)]}
          table={printing.table}
        />
      )}
    </div>
  );
}
