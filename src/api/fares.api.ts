import type { OfficialRoute } from '../types';
import { mockDelay } from './client';

/** Guards against typing slips such as 46500 for 465.00. */
export const MAX_FARE_ETB = 10_000;

let routes: OfficialRoute[] = [
  { id: 'R-014', origin: 'Addis Ababa', destination: 'Hawassa', stops: 3, officialFareEtb: 420, lastChanged: '2026-12-02', changedBy: 'Abel T.' },
  { id: 'R-021', origin: 'Addis Ababa', destination: 'Bahir Dar', stops: 5, officialFareEtb: 980, lastChanged: '2026-11-28', changedBy: 'Abel T.' },
  { id: 'R-003', origin: 'Addis Ababa', destination: 'Adama', stops: 1, officialFareEtb: 180, lastChanged: '2026-12-05', changedBy: 'Abel T.' },
  { id: 'R-032', origin: 'Addis Ababa', destination: 'Dire Dawa', stops: 6, officialFareEtb: 1150, lastChanged: '2026-11-19', changedBy: 'Abel T.' },
  { id: 'R-027', origin: 'Addis Ababa', destination: 'Gondar', stops: 4, officialFareEtb: 890, lastChanged: '2026-11-11', changedBy: 'Abel T.' },
];

export interface FareChange {
  routeId: string;
  newFareEtb: number;
  /** Stored with the audit entry once Safar_Backend is connected (API-143). */
  reason: string;
  actorName: string;
}

export async function fetchOfficialRoutes(): Promise<OfficialRoute[]> {
  await mockDelay();
  return routes;
}

export async function updateOfficialFare({ routeId, newFareEtb, actorName }: FareChange): Promise<void> {
  await mockDelay();
  if (!routes.some((r) => r.id === routeId)) throw new Error(`Route ${routeId} not found`);
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date());
  routes = routes.map((r) =>
    r.id === routeId ? { ...r, officialFareEtb: newFareEtb, lastChanged: today, changedBy: actorName } : r,
  );
}
