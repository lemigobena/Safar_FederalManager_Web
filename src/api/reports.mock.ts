import { nowInAddisAbaba, type IsoDate } from '../utils/dates';

export interface TripFlag {
  type: 'unapproved' | 'missingData';
  finding: string;
  /** Made by the Station Manager. The original value is always kept. */
  correction?: { field: string; oldValue: string; newValue: string; by: string; at: string; reason: string };
}

/** One stored departure record. Every report is worked out from these, so their totals agree. */
export interface TripRecord {
  tripId: string;
  date: IsoDate;
  hour: number;
  time: string;
  station: string;
  region: string;
  route: string;
  plateNo: string;
  driverNid: string;
  status: 'Approved' | 'Rejected' | 'Flagged';
  requestedSeats: number;
  offeredSeats: number;
  passengers: number;
  approvalMinutes: number;
  collectedEtb: number;
  refundedEtb: number;
  correction?: { at: string; by: string; reason: string };
  flag?: TripFlag;
}

const FIRST_RECORD: IsoDate = '2026-11-01';
const DEPARTURE_HOURS = [6, 9, 14];
const ADDIS_ABABA = 'Addis Ababa City Administration';

const SERVICES = [
  { station: 'Mercato', region: ADDIS_ABABA, route: 'Addis Ababa – Hawassa', fareEtb: 420, manager: 'Tigist Bekele' },
  { station: 'Mercato', region: ADDIS_ABABA, route: 'Addis Ababa – Dire Dawa', fareEtb: 1150, manager: 'Tigist Bekele' },
  { station: 'Lamberet', region: ADDIS_ABABA, route: 'Addis Ababa – Bahir Dar', fareEtb: 980, manager: 'Yonas Abebe' },
  { station: 'Lamberet', region: ADDIS_ABABA, route: 'Addis Ababa – Gondar', fareEtb: 890, manager: 'Yonas Abebe' },
  { station: 'Kality', region: ADDIS_ABABA, route: 'Addis Ababa – Adama', fareEtb: 180, manager: 'Marta Kebede' },
  { station: 'Adama', region: 'Oromia', route: 'Adama – Addis Ababa', fareEtb: 180, manager: 'Gemechu Tolera' },
  { station: 'Hawassa', region: 'Sidama', route: 'Hawassa – Addis Ababa', fareEtb: 420, manager: 'Bereket Samuel' },
  { station: 'Bahir Dar', region: 'Amhara', route: 'Bahir Dar – Addis Ababa', fareEtb: 980, manager: 'Alemnesh Worku' },
];

const CORRECTION_REASONS = [
  'Plate number entered incorrectly at the gate',
  'Passenger count recounted after boarding',
  'Departure time recorded late by the station',
];

export const STATION_ROUTES = SERVICES.map(({ station, region, route }) => ({ station, region, route }));

/** Repeatable number from 0 to 1, so the same period always gives the same figures. */
function sample(seed: string): number {
  let hash = 2166136261;
  for (const char of seed) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
  return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296;
}

const pick = (seed: string, min: number, max: number) => min + Math.floor(sample(seed) * (max - min + 1));
const pad = (value: number) => String(value).padStart(2, '0');

function createFlag(seed: string, status: TripRecord['status'], date: IsoDate, hour: number, manager: string): TripFlag | undefined {
  const isUnapproved = status === 'Flagged';
  if (!isUnapproved && (status !== 'Approved' || sample(`${seed}/missing`) >= 0.02)) return undefined;
  const isCorrected = sample(`${seed}/resolved`) < 0.6;
  const at = `${date} ${pad(hour + 3)}:${pad(pick(`${seed}/resolvedAt`, 0, 59))}`;
  if (isUnapproved) {
    return {
      type: 'unapproved',
      finding: 'Left the station with no approval record',
      ...(isCorrected && {
        correction: { field: 'Approval record', oldValue: 'None', newValue: 'Late record added', by: manager, at, reason: 'Operator cleared the vehicle but did not save the approval' },
      }),
    };
  }
  return {
    type: 'missingData',
    finding: 'Walk-in passenger count was not recorded',
    ...(isCorrected && {
      correction: { field: 'Walk-in passengers', oldValue: 'None', newValue: String(pick(`${seed}/walkIns`, 1, 9)), by: manager, at, reason: 'Count confirmed against the paper list' },
    }),
  };
}

function createTrip(date: IsoDate, day: number, serviceIndex: number, hourIndex: number): TripRecord {
  const { station, region, route, fareEtb, manager } = SERVICES[serviceIndex];
  const hour = DEPARTURE_HOURS[hourIndex];
  const seed = `${date}/${serviceIndex}/${hour}`;
  const chance = sample(`${seed}/status`);
  const status = chance < 0.05 ? 'Flagged' : chance < 0.1 ? 'Rejected' : 'Approved';
  const offeredSeats = 45;
  const requestedSeats = pick(`${seed}/requested`, 24, 62);
  const passengers = status === 'Rejected' ? 0 : Math.min(requestedSeats, offeredSeats);
  const flag = createFlag(seed, status, date, hour, manager);
  const refundedSeats = sample(`${seed}/refund`) < 0.2 ? pick(`${seed}/refunded`, 1, 3) : 0;

  return {
    tripId: `TRP-${10000 + day * SERVICES.length * DEPARTURE_HOURS.length + serviceIndex * DEPARTURE_HOURS.length + hourIndex}`,
    date,
    hour,
    time: `${pad(hour)}:${pad(pick(`${seed}/minute`, 0, 59))}`,
    station,
    region,
    route,
    plateNo: `AA-${pick(`${seed}/code`, 1, 3)}-${pick(`${seed}/plate`, 10000, 99999)}`,
    driverNid: `•••• ${pick(`${seed}/nid`, 1000, 9999)}`,
    status,
    requestedSeats,
    offeredSeats,
    passengers,
    approvalMinutes: pick(`${seed}/approval`, 3, 18),
    collectedEtb: passengers * fareEtb,
    refundedEtb: passengers > 0 ? refundedSeats * fareEtb : 0,
    ...(flag && { flag }),
    ...(status === 'Approved' && sample(`${seed}/correction`) < 0.04 && {
      correction: {
        at: `${date} ${pad(hour + 2)}:${pad(pick(`${seed}/corrected`, 0, 59))}`,
        by: manager,
        reason: CORRECTION_REASONS[pick(`${seed}/reason`, 0, CORRECTION_REASONS.length - 1)],
      },
    }),
  };
}

export function findTrips(from: IsoDate, to: IsoDate): TripRecord[] {
  const start = Date.parse(FIRST_RECORD);
  const now = nowInAddisAbaba();
  const today = now.slice(0, 10);
  const last = to < today ? to : today;
  const trips: TripRecord[] = [];
  for (let day = 0; ; day++) {
    const date = new Date(start + day * 86_400_000).toISOString().slice(0, 10);
    if (date > last) return trips.filter((t) => `${t.date} ${t.time}` <= now);
    if (date < from) continue;
    SERVICES.forEach((_, service) => DEPARTURE_HOURS.forEach((_, hour) => trips.push(createTrip(date, day, service, hour))));
  }
}
