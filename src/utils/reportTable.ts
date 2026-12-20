import type { ReportRow, ReportType } from '../api/reports.api';
import { TRANSLATIONS, type ReportColumn } from '../i18n/translations';
import type { Language } from '../types';
import { formatCount, formatEtb } from './format';

const COLUMNS: Record<ReportType, ReportColumn[]> = {
  departuresByStation: ['period', 'station', 'region', 'approved', 'rejected', 'flagged'],
  departuresByRoute: ['route', 'trips', 'passengers', 'occupancy'],
  unapprovedDepartures: ['trip', 'departed', 'route', 'station', 'plate', 'driver'],
  demandAndSupply: ['route', 'hour', 'requested', 'offered', 'difference', 'balance'],
  approvalTime: ['station', 'approvals', 'averageMinutes'],
  paymentsAndRefunds: ['route', 'collected', 'refunded', 'net'],
  recordCorrections: ['trip', 'station', 'correctedAt', 'correctedBy', 'reason'],
};

const MONEY_COLUMNS: ReportColumn[] = ['collected', 'refunded', 'net'];

export interface ReportTable {
  headers: string[];
  /** Plain values for CSV, so spreadsheets can still add numbers up. */
  values: (string | number)[][];
  /** The same cells formatted for reading. */
  display: string[][];
  numeric: boolean[];
}

export function buildReportTable(type: ReportType, rows: ReportRow[], lang: Language): ReportTable {
  const t = TRANSLATIONS[lang].reports;
  const columns = COLUMNS[type];
  const valueOf = (row: ReportRow, column: ReportColumn) =>
    column === 'balance' ? t.balance[row.balance as keyof typeof t.balance] : row[column];
  const format = (value: string | number, column: ReportColumn) => {
    if (typeof value === 'string') return value;
    return MONEY_COLUMNS.includes(column) ? formatEtb(value) : formatCount(value);
  };
  return {
    headers: columns.map((column) => t.columns[column]),
    values: rows.map((row) => columns.map((column) => valueOf(row, column))),
    display: rows.map((row) => columns.map((column) => format(valueOf(row, column), column))),
    numeric: columns.map((column) => typeof rows[0]?.[column] === 'number'),
  };
}
