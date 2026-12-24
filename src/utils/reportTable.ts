import type { FederalReport, Figures, Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatCount, formatShortDate } from './format';

export const REPORT_TYPES = ['departures', 'seatUse', 'revenue', 'refunds', 'interRegional', 'managerActivity'] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

export type ReportColumn =
  | 'region'
  | 'from'
  | 'to'
  | 'departures'
  | 'withinRegion'
  | 'interRegional'
  | 'seatsOffered'
  | 'seatsSold'
  | 'occupancy'
  | 'revenueEtb'
  | 'refunds'
  | 'refundedEtb'
  | 'activeManagers'
  | 'manager'
  | 'status'
  | 'assigned'
  | 'removed'
  | 'lastAction';

const COLUMNS: Record<ReportType, ReportColumn[]> = {
  departures: ['region', 'departures', 'withinRegion', 'interRegional'],
  seatUse: ['region', 'departures', 'seatsOffered', 'seatsSold', 'occupancy'],
  revenue: ['region', 'departures', 'seatsSold', 'revenueEtb'],
  refunds: ['region', 'refunds', 'refundedEtb'],
  interRegional: ['from', 'to', 'departures', 'seatsSold', 'occupancy', 'revenueEtb'],
  managerActivity: ['manager', 'region', 'status', 'assigned', 'removed', 'lastAction'],
};

/** Which daily figure the chart shows. Manager activity has no daily figure. */
export const CHART_MEASURE: Record<ReportType, keyof Figures | null> = {
  departures: 'departures',
  seatUse: 'seatsSold',
  revenue: 'revenueEtb',
  refunds: 'refundedEtb',
  interRegional: 'interRegional',
  managerActivity: null,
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
}

export function percentFilled({ seatsSold, seatsOffered }: Figures): number {
  return seatsOffered > 0 ? Math.round((100 * seatsSold) / seatsOffered) : 0;
}

const toRow = (f: Figures): Row => ({
  departures: f.departures,
  withinRegion: f.departures - f.interRegional,
  interRegional: f.interRegional,
  seatsOffered: f.seatsOffered,
  seatsSold: f.seatsSold,
  occupancy: percentFilled(f),
  revenueEtb: f.revenueEtb,
  refunds: f.refunds,
  refundedEtb: f.refundedEtb,
});

function addUp(rows: Figures[]): Figures {
  const total: Figures = { departures: 0, interRegional: 0, seatsOffered: 0, seatsSold: 0, revenueEtb: 0, refunds: 0, refundedEtb: 0 };
  for (const row of rows) for (const key of Object.keys(total) as (keyof Figures)[]) total[key] += row[key];
  return total;
}

function buildRows(type: ReportType, report: FederalReport, lang: Language): Row[] {
  const { managers: t } = TRANSLATIONS[lang];
  if (type === 'managerActivity') {
    return report.managers.map((m) => ({
      manager: m.name,
      region: m.region,
      status: m.isActive ? t.active : t.suspended,
      assigned: m.assigned,
      removed: m.removed,
      lastAction: m.lastActionAt ? formatShortDate(m.lastActionAt, lang) : '—',
    }));
  }
  if (type === 'interRegional') return report.corridors.map((c) => ({ from: c.from, to: c.to, ...toRow(c) }));
  return report.regions.map((r) => ({ region: r.region, ...toRow(r) }));
}

export function buildReportTable(type: ReportType, report: FederalReport, lang: Language): ReportTable {
  const t = TRANSLATIONS[lang].reports;
  const columns = COLUMNS[type];
  const rows = buildRows(type, report, lang);
  const cells = (row: Row) => columns.map((column) => row[column] ?? '');
  const format = (row: Cell[]) => row.map((value) => (typeof value === 'number' ? formatCount(value) : value));
  const totalRow = type === 'managerActivity' || rows.length === 0
    ? null
    : cells({ ...toRow(addUp(type === 'interRegional' ? report.corridors : report.regions)), [columns[0]]: t.total });
  return {
    headers: columns.map((column) => t.columns[column]),
    values: rows.map(cells),
    display: rows.map((row) => format(cells(row))),
    totals: totalRow && { values: totalRow, display: format(totalRow) },
    numeric: columns.map((column) => !TEXT_COLUMNS.includes(column)),
  };
}
