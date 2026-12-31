import type { FederalReport, Figures, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatCount, formatShortDate } from './format';

export const REPORT_TYPES = [
  'departures', 'interRegional', 'punctuality', 'demand', 'safety', 'coverage', 'managerActivity',
] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

/** These describe the situation today, so the report dates do not apply. */
export const isSnapshot = (type: ReportType) => type === 'safety' || type === 'coverage';

export type ReportColumn =
  | 'region'
  | 'from'
  | 'to'
  | 'departures'
  | 'withinRegion'
  | 'interRegional'
  | 'onTime'
  | 'onTimePct'
  | 'cancelled'
  | 'requests'
  | 'seatsRequested'
  | 'vehicles'
  | 'passed'
  | 'pending'
  | 'suspended'
  | 'drivers'
  | 'expiredLicences'
  | 'activeManagers'
  | 'stations'
  | 'stationsWithoutManager'
  | 'manager'
  | 'status'
  | 'assigned'
  | 'removed'
  | 'lastAction';

const COLUMNS: Record<ReportType, ReportColumn[]> = {
  departures: ['region', 'departures', 'withinRegion', 'interRegional'],
  interRegional: ['from', 'to', 'departures', 'onTimePct', 'cancelled'],
  punctuality: ['region', 'departures', 'onTime', 'onTimePct', 'cancelled'],
  demand: ['from', 'to', 'requests', 'seatsRequested', 'departures'],
  safety: ['region', 'vehicles', 'passed', 'pending', 'suspended', 'drivers', 'expiredLicences'],
  coverage: ['region', 'activeManagers', 'stations', 'stationsWithoutManager'],
  managerActivity: ['manager', 'region', 'status', 'assigned', 'removed', 'lastAction'],
};

/** Which daily figure the chart shows, for the reports that have one. */
export const CHART_MEASURE: Partial<Record<ReportType, 'departures' | 'interRegional' | 'cancelled'>> = {
  departures: 'departures',
  interRegional: 'interRegional',
  punctuality: 'cancelled',
};

const TEXT_COLUMNS: ReportColumn[] = ['region', 'from', 'to', 'manager', 'status', 'lastAction'];

type Cell = string | number;
type Row = Partial<Record<ReportColumn, Cell>>;

export interface ReportTable {
  headers: string[];
  /** Plain values for CSV, so spreadsheets can still add numbers up. */
  values: Cell[][];
  /** The same cells formatted for reading. */
  display: string[][];
  /** The total row, or null when adding up makes no sense. */
  totals: { values: Cell[]; display: string[] } | null;
  numeric: boolean[];
  /** Nothing happened in the period, so there is nothing to show or export. */
  isEmpty: boolean;
}

/** Share of departures that left on time, or null when nothing departed. */
export function onTimePercent({ departures, onTime }: Pick<Figures, 'departures' | 'onTime'>): number | null {
  return departures > 0 ? Math.round((100 * onTime) / departures) : null;
}

const tripRow = (f: Figures): Row => ({
  departures: f.departures,
  withinRegion: f.departures - f.interRegional,
  interRegional: f.interRegional,
  onTime: f.onTime,
  onTimePct: onTimePercent(f) ?? '—',
  cancelled: f.cancelled,
});

function buildRows(type: ReportType, report: FederalReport, lang: Language): Row[] {
  const { managers: t } = TRANSLATIONS[lang];
  switch (type) {
    case 'departures':
    case 'punctuality':
      return report.regions.map((r) => ({ region: r.region, ...tripRow(r) }));
    case 'interRegional':
      return report.corridors.map((c) => ({ from: c.from, to: c.to, ...tripRow(c) }));
    case 'demand':
      return report.demand.map((row) => ({ ...row }));
    case 'safety':
      return report.safety.map((row) => ({ ...row }));
    case 'coverage':
      return report.coverage.map((row) => ({ ...row }));
    case 'managerActivity':
      return report.managers.map((m) => ({
        manager: m.name,
        region: m.region,
        status: m.isActive ? t.active : t.suspended,
        assigned: m.assigned,
        removed: m.removed,
        lastAction: m.lastActionAt ? formatShortDate(m.lastActionAt, lang) : '—',
      }));
  }
}

function addUp(rows: Row[], columns: ReportColumn[]): Row {
  const sum = (column: ReportColumn) => rows.reduce((total, row) => total + (Number(row[column]) || 0), 0);
  const total: Row = Object.fromEntries(columns.map((column) => [column, TEXT_COLUMNS.includes(column) ? '' : sum(column)]));
  // Percentages cannot be added up, so the total comes from the counts behind them.
  if (columns.includes('onTimePct')) {
    total.onTimePct = onTimePercent({ departures: sum('departures'), onTime: sum('onTime') }) ?? '—';
  }
  return total;
}

export function buildReportTable(type: ReportType, report: FederalReport, lang: Language): ReportTable {
  const t = TRANSLATIONS[lang].reports;
  const columns = COLUMNS[type];
  const rows = buildRows(type, report, lang);
  const cells = (row: Row) => columns.map((column) => row[column] ?? '');
  const format = (row: Cell[]) => row.map((value) => (typeof value === 'number' ? formatCount(value) : value));
  const total = addUp(rows, columns);
  const totalRow = type === 'managerActivity' || rows.length === 0 ? null : cells({ ...total, [columns[0]]: t.total });
  const countsTrips = type === 'departures' || type === 'punctuality';
  return {
    headers: columns.map((column) => t.columns[column]),
    values: rows.map(cells),
    display: rows.map((row) => format(cells(row))),
    totals: totalRow && { values: totalRow, display: format(totalRow) },
    numeric: columns.map((column) => !TEXT_COLUMNS.includes(column)),
    isEmpty: rows.length === 0 || (countsTrips && !total.departures && !total.cancelled),
  };
}
