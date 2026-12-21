import { startOfWeek, addDays, type IsoDate } from '../utils/dates';
import { mockDelay } from './client';
import { findTrips, STATION_ROUTES, type TripRecord } from './reports.mock';

/** The seven Ministry reports, in SRS Table 5 order. */
export const REPORT_TYPES = [
  'departuresByStation',
  'departuresByRoute',
  'unapprovedDepartures',
  'demandAndSupply',
  'approvalTime',
  'paymentsAndRefunds',
  'recordCorrections',
] as const;

export type ReportType = (typeof REPORT_TYPES)[number];
export type ReportGrouping = 'day' | 'week' | 'month';
export type ReportRow = Record<string, string | number>;

export interface ReportFilters {
  from: IsoDate;
  to: IsoDate;
  /** Empty means every region, station or route. */
  region: string;
  station: string;
  route: string;
}

export interface ReportScope {
  /** Every route each station serves, for the filter lists. */
  stationRoutes: { station: string; region: string; route: string }[];
  recordCount: number;
}

function findRecords({ from, to, region, station, route }: ReportFilters): TripRecord[] {
  return findTrips(from, to).filter(
    (t) => (!region || t.region === region) && (!station || t.station === station) && (!route || t.route === route),
  );
}

function groupBy(trips: TripRecord[], keyOf: (trip: TripRecord) => string): TripRecord[][] {
  const groups = new Map<string, TripRecord[]>();
  for (const trip of trips) {
    const key = keyOf(trip);
    const group = groups.get(key);
    if (group) group.push(trip);
    else groups.set(key, [trip]);
  }
  return [...groups.values()];
}

const sum = (trips: TripRecord[], valueOf: (trip: TripRecord) => number) => trips.reduce((total, t) => total + valueOf(t), 0);
const count = (trips: TripRecord[], status: TripRecord['status']) => trips.filter((t) => t.status === status).length;
const oneDecimal = (value: number) => Math.round(value * 10) / 10;

/** Weeks start on Monday and are cut to the chosen dates, so a row never claims days outside them. */
function periodLabel(date: IsoDate, grouping: ReportGrouping, { from, to }: ReportFilters): string {
  if (grouping === 'day') return date;
  if (grouping === 'month') return date.slice(0, 7);
  const monday = startOfWeek(date);
  const sunday = addDays(monday, 6);
  return `${monday < from ? from : monday} – ${sunday > to ? to : sunday}`;
}

function buildRows(type: ReportType, filters: ReportFilters, grouping: ReportGrouping): ReportRow[] {
  const trips = findRecords(filters);
  switch (type) {
    case 'departuresByStation':
      return groupBy(trips, (t) => `${periodLabel(t.date, grouping, filters)}|${t.station}`).map((group) => ({
        period: periodLabel(group[0].date, grouping, filters),
        station: group[0].station,
        region: group[0].region,
        approved: count(group, 'Approved'),
        rejected: count(group, 'Rejected'),
        flagged: count(group, 'Flagged'),
      }));
    case 'departuresByRoute':
      return groupBy(trips.filter((t) => t.status !== 'Rejected'), (t) => t.route).map((group) => ({
        route: group[0].route,
        trips: group.length,
        passengers: sum(group, (t) => t.passengers),
        occupancy: oneDecimal((100 * sum(group, (t) => t.passengers)) / sum(group, (t) => t.offeredSeats)),
      }));
    case 'unapprovedDepartures':
      return trips.filter((t) => t.status === 'Flagged').map((t) => ({
        trip: t.tripId,
        departed: `${t.date} ${t.time}`,
        route: t.route,
        station: t.station,
        plate: t.plateNo,
        driver: t.driverNid,
      }));
    case 'demandAndSupply':
      return groupBy(trips, (t) => `${t.route}|${t.hour}`).map((group) => {
        const requested = sum(group, (t) => t.requestedSeats);
        const offered = sum(group, (t) => t.offeredSeats);
        return {
          route: group[0].route,
          hour: `${String(group[0].hour).padStart(2, '0')}:00`,
          requested,
          offered,
          difference: offered - requested,
          balance: requested > offered ? 'shortage' : requested < offered ? 'oversupply' : 'balanced',
        };
      }).sort((a, b) => a.route.localeCompare(b.route) || a.hour.localeCompare(b.hour));
    case 'approvalTime':
      return groupBy(trips.filter((t) => t.status === 'Approved'), (t) => t.station).map((group) => ({
        station: group[0].station,
        approvals: group.length,
        averageMinutes: oneDecimal(sum(group, (t) => t.approvalMinutes) / group.length),
      }));
    case 'paymentsAndRefunds':
      return groupBy(trips.filter((t) => t.collectedEtb > 0), (t) => t.route).map((group) => {
        const collected = sum(group, (t) => t.collectedEtb);
        const refunded = sum(group, (t) => t.refundedEtb);
        return { route: group[0].route, collected, refunded, net: collected - refunded };
      });
    case 'recordCorrections':
      return trips.flatMap((t) => (t.correction
        ? [{ trip: t.tripId, station: t.station, correctedAt: t.correction.at, correctedBy: t.correction.by, reason: t.correction.reason }]
        : []));
  }
}

export async function fetchReportScope(filters: ReportFilters): Promise<ReportScope> {
  await mockDelay();
  return { stationRoutes: STATION_ROUTES, recordCount: findRecords(filters).length };
}

export async function fetchReport(type: ReportType, filters: ReportFilters, grouping: ReportGrouping): Promise<ReportRow[]> {
  await mockDelay();
  return buildRows(type, filters, grouping);
}
