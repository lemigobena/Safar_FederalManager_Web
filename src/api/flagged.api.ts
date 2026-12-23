import { nowInAddisAbaba, type IsoDate } from '../utils/dates';
import { recordAudit } from './audit.api';
import { mockDelay } from './client';
import { findTrips, type TripFlag, type TripRecord } from './reports.mock';

export type FlagStatus = 'Flagged' | 'Corrected' | 'FalseAlarm';
export type ReviewOutcome = 'followUp' | 'falseAlarm';

export interface FlagReview {
  outcome: ReviewOutcome;
  note: string;
  by: string;
  at: string;
}

export interface FlaggedTrip extends Pick<
  TripRecord,
  'tripId' | 'date' | 'time' | 'route' | 'station' | 'region' | 'plateNo' | 'driverNid' | 'passengers'
> {
  flag: TripFlag;
  status: FlagStatus;
  reviews: FlagReview[];
}

/** Reviews are only ever added to, never changed or removed (SRS FR-12). */
const reviewsByTrip = new Map<string, FlagReview[]>();

function toStatus(flag: TripFlag, reviews: FlagReview[]): FlagStatus {
  if (flag.correction) return 'Corrected';
  return reviews.some((r) => r.outcome === 'falseAlarm') ? 'FalseAlarm' : 'Flagged';
}

/** Flagged trips in the period, newest first. */
export async function fetchFlaggedTrips(from: IsoDate, to: IsoDate): Promise<FlaggedTrip[]> {
  await mockDelay();
  return findTrips(from, to)
    .flatMap(({ flag, tripId, date, time, route, station, region, plateNo, driverNid, passengers }) => {
      if (!flag) return [];
      const reviews = reviewsByTrip.get(tripId) ?? [];
      const status = toStatus(flag, reviews);
      return [{ tripId, date, time, route, station, region, plateNo, driverNid, passengers, flag, status, reviews }];
    })
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
}

export interface ReviewInput {
  tripId: string;
  outcome: ReviewOutcome;
  note: string;
  actorName: string;
}

export async function addFlagReview({ tripId, outcome, note, actorName }: ReviewInput): Promise<void> {
  await mockDelay();
  if (!note.trim()) throw new Error('A review note is required');
  reviewsByTrip.set(tripId, [...(reviewsByTrip.get(tripId) ?? []), { outcome, note: note.trim(), by: actorName, at: nowInAddisAbaba() }]);
  recordAudit({
    actor: actorName, action: 'REVIEW', entityType: 'Trips', entityId: tripId, oldValue: 'Flagged',
    newValue: outcome === 'falseAlarm' ? 'False alarm' : 'Follow-up', reason: note.trim(),
  });
}
