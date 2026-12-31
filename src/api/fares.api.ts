import type { OfficialRoute } from '../types';
import { todayInAddisAbaba } from '../utils/dates';
import { formatEtb } from '../utils/format';
import { recordAudit } from './audit.api';
import { mockDelay } from './client';
import { findStation } from './stations.api';

/** Guards against typing slips such as 46500 for 465.00. */
export const MAX_FARE_ETB = 10_000;
export const MAX_STOPS = 50;

type StoredRoute = Omit<OfficialRoute, 'origin' | 'destination' | 'originStation' | 'destinationStation'>;

let routes: StoredRoute[] = [
  { id: 'R-014', originStationId: 'ST-001', destinationStationId: 'ST-005', stops: 3, officialFareEtb: 420, lastChanged: '2026-12-02', changedBy: 'Abel T.', isActive: true },
  { id: 'R-021', originStationId: 'ST-002', destinationStationId: 'ST-006', stops: 5, officialFareEtb: 980, lastChanged: '2026-11-28', changedBy: 'Abel T.', isActive: true },
  { id: 'R-003', originStationId: 'ST-003', destinationStationId: 'ST-004', stops: 1, officialFareEtb: 180, lastChanged: '2026-12-05', changedBy: 'Abel T.', isActive: true },
  { id: 'R-032', originStationId: 'ST-001', destinationStationId: 'ST-008', stops: 6, officialFareEtb: 1150, lastChanged: '2026-11-19', changedBy: 'Abel T.', isActive: true },
  { id: 'R-027', originStationId: 'ST-002', destinationStationId: 'ST-007', stops: 4, officialFareEtb: 890, lastChanged: '2026-11-11', changedBy: 'Abel T.', isActive: true },
];
let nextRouteNumber = 33;

function withStations(route: StoredRoute): OfficialRoute {
  const origin = findStation(route.originStationId);
  const destination = findStation(route.destinationStationId);
  if (!origin || !destination) throw new Error(`Route ${route.id} has an unknown station`);
  return { ...route, origin: origin.city, originStation: origin.name, destination: destination.city, destinationStation: destination.name };
}

function findRoute(id: string): StoredRoute {
  const route = routes.find((r) => r.id === id);
  if (!route) throw new Error(`Route ${id} not found`);
  return route;
}

export async function fetchOfficialRoutes(): Promise<OfficialRoute[]> {
  await mockDelay();
  return routes.map(withStations);
}

export interface RouteChange {
  routeId: string;
  officialFareEtb: number;
  stops: number;
  reason: string;
  actorName: string;
}

export async function updateOfficialRoute({ routeId, officialFareEtb, stops, reason, actorName }: RouteChange): Promise<OfficialRoute> {
  await mockDelay();
  const before = findRoute(routeId);
  const after = { ...before, officialFareEtb, stops, lastChanged: todayInAddisAbaba(), changedBy: actorName };
  const describe = (route: StoredRoute) => [
    ...(before.officialFareEtb !== officialFareEtb ? [`${formatEtb(route.officialFareEtb)} ETB`] : []),
    ...(before.stops !== stops ? [`${route.stops} stops`] : []),
  ].join(' · ');
  routes = routes.map((r) => (r.id === routeId ? after : r));
  recordAudit({
    actor: actorName, action: 'UPDATE', entityType: 'Routes', entityId: routeId,
    oldValue: describe(before), newValue: describe(after), reason,
  });
  return withStations(after);
}

export type RouteInput = Pick<OfficialRoute, 'originStationId' | 'destinationStationId' | 'officialFareEtb' | 'stops'>;

/** Returns null when a route between these two stations already exists. */
export async function addOfficialRoute(input: RouteInput, actorName: string): Promise<OfficialRoute | null> {
  await mockDelay();
  const isDuplicate = routes.some(
    (r) => r.originStationId === input.originStationId && r.destinationStationId === input.destinationStationId,
  );
  if (isDuplicate) return null;
  const route = {
    ...input, id: `R-${String(nextRouteNumber++).padStart(3, '0')}`, lastChanged: todayInAddisAbaba(), changedBy: actorName, isActive: true,
  };
  const added = withStations(route);
  routes = [...routes, route];
  recordAudit({
    actor: actorName, action: 'CREATE', entityType: 'Routes', entityId: route.id, oldValue: '',
    newValue: `${added.originStation} – ${added.destinationStation} · ${formatEtb(route.officialFareEtb)} ETB · ${route.stops} stops`,
  });
  return added;
}

/** Restoring needs both stations to be active. Returns false when one is not. */
export async function setRouteActive(id: string, isActive: boolean, actorName: string): Promise<boolean> {
  await mockDelay();
  const route = findRoute(id);
  const stationsActive = [route.originStationId, route.destinationStationId].every((s) => findStation(s)?.isActive);
  if (isActive && !stationsActive) return false;
  routes = routes.map((r) => (r.id === id ? { ...r, isActive } : r));
  recordAudit({
    actor: actorName, action: isActive ? 'RESTORE' : 'DEACTIVATE', entityType: 'Routes', entityId: id,
    oldValue: isActive ? 'Deactivated' : 'Active', newValue: isActive ? 'Active' : 'Deactivated',
  });
  return true;
}
