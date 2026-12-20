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
import { LoadStatus } from '../components/LoadStatus';
import { PeriodModal } from '../components/PeriodModal';
import { PrintableReport } from '../components/PrintableReport';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { downloadCsv } from '../utils/csv';
import { addDays, todayInAddisAbaba } from '../utils/dates';
import { formatLongDate, formatPeriod } from '../utils/format';
import { buildReportTable, type ReportTable } from '../utils/reportTable';

interface MinistryReportsPageProps {
  lang: Language;
  actorName: string;
}

type ExportStatus = { type: ReportType; phase: 'working' | 'empty' | 'failed' };

const GROUPINGS: ReportGrouping[] = ['day', 'week', 'month'];

function lastSevenDays(): ReportFilters {
  const today = todayInAddisAbaba();
  return { from: addDays(today, -6), to: today, region: '', station: '' };
}

function toFileName(type: ReportType, { from, to }: ReportFilters): string {
  return `safar-${type.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}_${from}_${to}`;
}

export function MinistryReportsPage({ lang, actorName }: MinistryReportsPageProps) {
  const t = TRANSLATIONS[lang].reports;
  const [filters, setFilters] = useState(lastSevenDays);
  const [grouping, setGrouping] = useState<ReportGrouping>('day');
  const [choosingPeriod, setChoosingPeriod] = useState(false);
  const [exportStatus, setExportStatus] = useState<ExportStatus | null>(null);
  const [printing, setPrinting] = useState<{ type: ReportType; table: ReportTable; generatedAt: Date } | null>(null);
  const loadScope = useCallback(() => fetchReportScope(filters), [filters]);
  const { state, retry } = useLoad(loadScope);

  const updateFilters = (change: Partial<ReportFilters>) => {
    setFilters((f) => ({ ...f, ...change }));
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

  const handleExport = async (type: ReportType, format: 'csv' | 'pdf') => {
    setExportStatus({ type, phase: 'working' });
    try {
      const rows = await fetchReport(type, filters, grouping);
      if (rows.length === 0) {
        setExportStatus({ type, phase: 'empty' });
        return;
      }
      setExportStatus(null);
      const table = buildReportTable(type, rows, lang);
      if (format === 'csv') downloadCsv(`${toFileName(type, filters)}.csv`, [table.headers, ...table.values]);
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

  const { stations, recordCount } = state.data;
  const regions = [...new Set(stations.map((s) => s.region))];
  const period = formatPeriod(filters.from, filters.to, lang);
  const scope = `${t.scope}: ${filters.station || filters.region || t.national}`;
  const working = exportStatus?.phase === 'working';

  return (
    <div>
      {header}

      <div className="card filter-bar" role="group" aria-label={t.filters}>
        <button type="button" className="filter-pill filter-pill-on filter-period" onClick={() => setChoosingPeriod(true)}>
          {t.period}: {period}
        </button>
        <span className="filter-pill filter-pill-on filter-scope">{scope}</span>
        <select
          id="filter-region"
          className="filter-pill"
          aria-label={t.region}
          value={filters.region}
          onChange={(e) => updateFilters({ region: e.target.value, station: '' })}
        >
          <option value="">{t.allRegions}</option>
          {regions.map((region) => <option key={region} value={region}>{region}</option>)}
        </select>
        <select
          id="filter-station"
          className="filter-pill"
          aria-label={t.station}
          value={filters.station}
          onChange={(e) => updateFilters({ station: e.target.value })}
        >
          <option value="">{t.allStations}</option>
          {stations.filter((s) => !filters.region || s.region === filters.region).map((s) => (
            <option key={s.name} value={s.name}>{s.name}</option>
          ))}
        </select>
        <p className="filter-note">{t.exportNote}</p>
      </div>

      {recordCount === 0 ? (
        <div className="card empty-panel" role="status">
          <span className="empty-mark" aria-hidden="true" />
          <h2 className="panel-title">{t.emptyTitle(formatPeriod(filters.from, filters.to, lang, 'long'))}</h2>
          <p>{t.emptyText}</p>
        </div>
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
                  <button type="button" className="btn btn-outline" aria-label={`${t.exportCsv}: ${title}`} disabled={working} onClick={() => handleExport(type, 'csv')}>
                    {t.exportCsv}
                  </button>
                  <button type="button" className="btn btn-outline" aria-label={`${t.exportPdf}: ${title}`} disabled={working} onClick={() => handleExport(type, 'pdf')}>
                    {t.exportPdf}
                  </button>
                  {type === 'departuresByStation' && (
                    <select id="report-group" aria-label={t.groupBy} value={grouping} onChange={(e) => setGrouping(e.target.value as ReportGrouping)}>
                      {GROUPINGS.map((g) => <option key={g} value={g}>{t.grouping[g]}</option>)}
                    </select>
                  )}
                </div>
                {status === 'empty' && <p className="report-message" role="status">{t.noMatch}</p>}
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
      {printing && (
        <PrintableReport
          title={t.types[printing.type].title}
          details={[`${t.period}: ${period} · ${scope}`, t.generated(formatLongDate(printing.generatedAt, lang), actorName)]}
          table={printing.table}
        />
      )}
    </div>
  );
}
