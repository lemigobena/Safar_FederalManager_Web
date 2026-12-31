import { useCallback, useState } from 'react';
import { flushSync } from 'react-dom';
import { fetchRegions } from '../api/managers.api';
import { fetchFederalReport, MAX_REPORT_DAYS, type ReportFilters } from '../api/reports.api';
import { DailyChart } from '../components/DailyChart';
import { KpiGrid } from '../components/KpiGrid';
import { LoadStatus } from '../components/LoadStatus';
import { PrintableReport } from '../components/PrintableReport';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { FederalReport, Language, Region } from '../types';
import { downloadCsv } from '../utils/csv';
import { addDays, countDays, lastFourteenDays, todayInAddisAbaba } from '../utils/dates';
import { formatCount, formatLongDate, formatPercent, formatPeriod } from '../utils/format';
import { buildReportTable, CHART_MEASURE, isSnapshot, onTimePercent, REPORT_TYPES, type ReportType } from '../utils/reportTable';

interface ReportsPageProps {
  lang: Language;
  actorName: string;
}

type RangeError = 'dateRequired' | 'endBeforeStart' | 'futureDate' | 'periodTooLong';

function checkRange(from: string, to: string, today: string): RangeError | null {
  if (!from || !to) return 'dateRequired';
  if (to < from) return 'endBeforeStart';
  if (to > today) return 'futureDate';
  return addDays(from, MAX_REPORT_DAYS) <= to ? 'periodTooLong' : null;
}

export function ReportsPage({ lang, actorName }: ReportsPageProps) {
  const t = TRANSLATIONS[lang].reports;
  const [type, setType] = useState<ReportType>('departures');
  const [today] = useState(todayInAddisAbaba);
  const [dates, setDates] = useState(lastFourteenDays);
  /** The last filters that were valid. The report always shows these. */
  const [filters, setFilters] = useState<ReportFilters>({ ...dates, regionId: '' });
  const rangeError = isSnapshot(type) ? null : checkRange(dates.from, dates.to, today);
  const { state: regionState } = useLoad<Region[]>(fetchRegions);
  const loadReport = useCallback(() => fetchFederalReport(filters), [filters]);
  const { state, retry } = useLoad(loadReport);

  const handleDate = (change: Partial<typeof dates>) => {
    const next = { ...dates, ...change };
    setDates(next);
    if (!checkRange(next.from, next.to, today)) setFilters((current) => ({ ...current, ...next }));
  };

  const regions = regionState.phase === 'ready' ? regionState.data : [];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-field">
          <label htmlFor="report-type">{t.type}</label>
          <select id="report-type" value={type} onChange={(e) => setType(e.target.value as ReportType)}>
            {REPORT_TYPES.map((option) => <option key={option} value={option}>{t.types[option]}</option>)}
          </select>
        </div>
        {!isSnapshot(type) && (['from', 'to'] as const).map((field) => (
          <div key={field} className="filter-field">
            <label htmlFor={`report-${field}`}>{t[field]}</label>
            <input
              id={`report-${field}`}
              type="date"
              max={today}
              value={dates[field]}
              aria-invalid={rangeError !== null}
              aria-describedby={rangeError ? 'report-range-error' : undefined}
              onChange={(e) => handleDate({ [field]: e.target.value })}
            />
          </div>
        ))}
        <div className="filter-field">
          <label htmlFor="report-region">{t.region}</label>
          <select
            id="report-region"
            value={filters.regionId}
            onChange={(e) => setFilters((current) => ({ ...current, regionId: e.target.value }))}
          >
            <option value="">{t.allRegions}</option>
            {regions.map((region) => <option key={region.id} value={region.id}>{region.name}</option>)}
          </select>
        </div>
      </div>
      {rangeError && <p id="report-range-error" className="field-error filter-error" role="alert">{t[rangeError]}</p>}

      {state.phase === 'ready' ? (
        <ReportContent
          type={type}
          report={state.data}
          regionName={regions.find((r) => r.id === state.data.regionId)?.name ?? t.allRegions}
          upToDate={
            state.data.from === filters.from && state.data.to === filters.to && state.data.regionId === filters.regionId
          }
          datesValid={rangeError === null}
          lang={lang}
          actorName={actorName}
        />
      ) : (
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      )}
    </div>
  );
}

interface ReportContentProps {
  type: ReportType;
  report: FederalReport;
  regionName: string;
  /** False while the filters on screen differ from the report shown. */
  upToDate: boolean;
  datesValid: boolean;
  lang: Language;
  actorName: string;
}

function ReportContent({ type, report, regionName, upToDate, datesValid, lang, actorName }: ReportContentProps) {
  const t = TRANSLATIONS[lang].reports;
  const [printedAt, setPrintedAt] = useState<Date | null>(null);
  const table = buildReportTable(type, report, lang);
  const measure = CHART_MEASURE[type];
  const snapshot = isSnapshot(type);
  const canExport = upToDate && datesValid && !table.isEmpty;
  const today = todayInAddisAbaba();
  const details = `${snapshot ? t.asOf(formatPeriod(today, today, lang)) : formatPeriod(report.from, report.to, lang)} · ${regionName}`;
  const fileName = `safar-federal-${type.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}_${snapshot ? today : `${report.from}_${report.to}`}`;
  const measureLabel = measure === 'cancelled' ? t.columns.cancelled : t.types[type];

  const handlePrint = () => {
    const pageTitle = document.title;
    window.addEventListener('afterprint', () => {
      document.title = pageTitle;
      setPrintedAt(null);
    }, { once: true });
    // The report must be on the page before the print window opens.
    flushSync(() => setPrintedAt(new Date()));
    document.title = fileName;
    window.print();
  };

  return (
    <div className={upToDate ? undefined : 'is-updating'} aria-busy={!upToDate}>
      {!snapshot && <TripKpis report={report} lang={lang} />}

      {measure && !table.isEmpty && (
        <DailyChart
          title={t.chartTitle(measureLabel)}
          subtitle={t.chartSubtitle}
          days={report.days}
          measure={measure}
        />
      )}

      <section className="card section-card" aria-labelledby="report-title">
        <div className="section-card-head">
          <div>
            <h2 id="report-title" className="section-title">{t.types[type]}</h2>
            <p className="page-subtitle">{upToDate ? details : t.updating}</p>
          </div>
          <div className="button-row">
            <button
              type="button"
              className="btn btn-outline"
              disabled={!canExport}
              onClick={() => downloadCsv(`${fileName}.csv`, [table.headers, ...table.values, ...(table.totals ? [table.totals.values] : [])])}
            >
              {t.exportCsv}
            </button>
            <button type="button" className="btn btn-primary" disabled={!canExport} onClick={handlePrint}>{t.exportPdf}</button>
          </div>
        </div>
        {table.isEmpty ? (
          <p className="state-message" role="status">{t.empty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="report-title" className="table-wrapper">
            <table>
              <thead>
                <tr>
                  {table.headers.map((header, i) => (
                    <th key={header} scope="col" className={table.numeric[i] ? 'numeric' : undefined}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.display.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, i) => <td key={i} className={table.numeric[i] ? 'numeric' : undefined}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
              {table.totals && (
                <tfoot>
                  <tr className="table-total-row">
                    {table.totals.display.map((cell, i) => <td key={i} className={table.numeric[i] ? 'numeric' : undefined}>{cell}</td>)}
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}
      </section>

      {printedAt && (
        <PrintableReport
          title={t.types[type]}
          details={[details, t.generated(formatLongDate(printedAt, lang), actorName)]}
          table={table}
        />
      )}
    </div>
  );
}

/** The period's main figures, each next to the same number of days just before it. */
function TripKpis({ report, lang }: { report: FederalReport; lang: Language }) {
  const t = TRANSLATIONS[lang].reports;
  const { totals, previous } = report;
  const days = countDays(report.from, report.to);
  const count = (label: string, now: number, before: number) => {
    const change = before > 0 ? Math.round((100 * (now - before)) / before) : null;
    const sign = change !== null && change > 0 ? '+' : '';
    return {
      label,
      value: formatCount(now),
      hint: `${change === null ? '' : `${sign}${change}% · `}${t.previous(formatCount(before), days)}`,
    };
  };
  return (
    <KpiGrid
      items={[
        count(t.columns.departures, totals.departures, previous.departures),
        count(t.types.interRegional, totals.interRegional, previous.interRegional),
        {
          label: t.onTimeRate,
          value: formatPercent(onTimePercent(totals)),
          hint: t.previous(formatPercent(onTimePercent(previous)), days),
        },
        count(t.columns.cancelled, totals.cancelled, previous.cancelled),
      ]}
    />
  );
}
