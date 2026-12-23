import type { Station, StationInput } from '../types';
import { recordAudit } from './audit.api';
import { mockDelay } from './client';

let stations: Station[] = [
  { id: 'ST-001', name: 'Mercato', city: 'Addis Ababa', region: 'Addis Ababa City Administration', isActive: true },
  { id: 'ST-002', name: 'Lamberet', city: 'Addis Ababa', region: 'Addis Ababa City Administration', isActive: true },
  { id: 'ST-003', name: 'Kality', city: 'Addis Ababa', region: 'Addis Ababa City Administration', isActive: true },
  { id: 'ST-004', name: 'Adama', city: 'Adama', region: 'Oromia', isActive: true },
  { id: 'ST-005', name: 'Hawassa', city: 'Hawassa', region: 'Sidama', isActive: true },
  { id: 'ST-006', name: 'Bahir Dar', city: 'Bahir Dar', region: 'Amhara', isActive: true },
  { id: 'ST-007', name: 'Gondar', city: 'Gondar', region: 'Amhara', isActive: true },
  { id: 'ST-008', name: 'Dire Dawa', city: 'Dire Dawa', region: 'Dire Dawa City Administration', isActive: true },
];

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** Read by the routes mock, which stands in for the join the database will do. */
export function findStation(id: string): Station | undefined {
  return stations.find((s) => s.id === id);
}

export async function fetchStations(): Promise<Station[]> {
  await mockDelay();
  return stations;
}

/** Returns null when the city already has a station with this name. */
export async function addStation(input: StationInput, actorName: string): Promise<Station | null> {
  await mockDelay();
  if (stations.some((s) => same(s.name, input.name) && same(s.city, input.city))) return null;
  const station = { ...input, id: `ST-${String(stations.length + 1).padStart(3, '0')}`, isActive: true };
  stations = [...stations, station];
  recordAudit({
    actor: actorName, action: 'CREATE', entityType: 'Stations', entityId: station.id, oldValue: '',
    newValue: `${station.name}, ${station.city}, ${station.region}`,
  });
  return station;
}

export async function setStationActive(id: string, isActive: boolean, actorName: string): Promise<void> {
  await mockDelay();
  if (!findStation(id)) throw new Error(`Station ${id} not found`);
  stations = stations.map((s) => (s.id === id ? { ...s, isActive } : s));
  recordAudit({
    actor: actorName, action: isActive ? 'RESTORE' : 'DEACTIVATE', entityType: 'Stations', entityId: id,
    oldValue: isActive ? 'Deactivated' : 'Active', newValue: isActive ? 'Active' : 'Deactivated',
  });
}
