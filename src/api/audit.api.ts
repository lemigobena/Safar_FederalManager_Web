import type { AuditAction, AuditEntry } from '../types';
import { nowInUtc, type IsoDate } from '../utils/dates';
import { mockDelay } from './client';
import { findTrips, type TripRecord } from './reports.mock';

/** Station Operators who decide departures in the sample data. */
const OPERATORS: Record<string, string> = {
  Mercato: 'Olit O.',
  Lamberet: 'Rahel M.',
  Kality: 'Samuel D.',
  Adama: 'Chaltu B.',
  Hawassa: 'Dagim S.',
  'Bahir Dar': 'Fasil T.',
};

/** Actions taken in this session. Entries can be added and read; there is deliberately no way to change or remove one. */
const recorded: AuditEntry[] = [];
let nextId = 1;

export function recordAudit(entry: Omit<AuditEntry, 'id' | 'timestamp' | 'channel'>): void {
  recorded.push(Object.freeze({ ...entry, id: `session-${nextId++}`, timestamp: nowInUtc(), channel: 'Web' }));
}

/** Trip records use Ethiopian time (UTC+3); the audit log uses UTC. */
function toUtc(localTime: string): string {
  return new Date(Date.parse(`${localTime.replace(' ', 'T')}:00+03:00`)).toISOString().slice(0, 19).replace('T', ' ');
}

function entriesForTrip(trip: TripRecord): AuditEntry[] {
  const entity = { entityType: 'Trips', entityId: trip.tripId };
  const make = (
    action: AuditAction, localTime: string, actor: string, oldValue: string, newValue: string, reason?: string,
  ): AuditEntry => ({
    ...entity, id: `${trip.tripId}-${action}`, action, timestamp: toUtc(localTime), actor, oldValue, newValue, reason,
    channel: actor === 'System' ? 'System' : 'Web',
  });

  const departed = `${trip.date} ${trip.time}`;
  const entries: AuditEntry[] = [];
  if (trip.status === 'Flagged') entries.push(make('FLAG', departed, 'System', 'is_flagged = FALSE', 'is_flagged = TRUE'));
  else {
    entries.push(make(
      trip.status === 'Approved' ? 'APPROVE' : 'REJECT', departed, OPERATORS[trip.station], 'Boarding', trip.status,
    ));
  }
  if (trip.flag?.type === 'missingData') entries.push(make('FLAG', departed, 'System', 'is_flagged = FALSE', 'is_flagged = TRUE', trip.flag.finding));
  if (trip.flag?.correction) {
    const { at, by, field, oldValue, newValue, reason } = trip.flag.correction;
    entries.push(make('CORRECT', at, by, `${field}: ${oldValue}`, newValue, reason));
  } else if (trip.correction) {
    entries.push(make('CORRECT', trip.correction.at, trip.correction.by, '', 'Record corrected', trip.correction.reason));
  }
  return entries;
}

/** Entries whose UTC date is in the period, newest first. */
export async function fetchAuditEntries(from: IsoDate, to: IsoDate): Promise<AuditEntry[]> {
  await mockDelay();
  const now = nowInUtc();
  return [...recorded, ...findTrips(from, to).flatMap(entriesForTrip)]
    .filter(({ timestamp }) => timestamp.slice(0, 10) >= from && timestamp.slice(0, 10) <= to && timestamp <= now)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}
