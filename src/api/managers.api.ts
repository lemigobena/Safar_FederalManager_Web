import type { Region, RegionalManagerAccount, RegionalManagerInput } from '../types';
import { mockDelay } from './client';
import { REGIONS } from './figures.mock';

let managers: RegionalManagerAccount[] = [
  { id: 'rm-1', name: 'Hire Bikila', phone: '+251911430982', email: 'hire.bikila@mol.gov.et', regionId: 'OR', region: 'Oromia', preferredLang: 'AO', isActive: true },
  { id: 'rm-2', name: 'Selam Girma', phone: '+251913778204', email: 'selam.girma@mol.gov.et', regionId: 'AM', region: 'Amhara', preferredLang: 'AM', isActive: true },
  { id: 'rm-3', name: 'Dawit Alemu', phone: '+251910562318', email: 'dawit.alemu@mol.gov.et', regionId: 'SD', region: 'Sidama', preferredLang: 'AM', isActive: true },
  { id: 'rm-4', name: 'Hanna Yosef', phone: '+251911204997', email: 'hanna.yosef@mol.gov.et', regionId: 'AA', region: 'Addis Ababa', preferredLang: 'AM', isActive: false },
];

export interface RegionalManagersData {
  managers: RegionalManagerAccount[];
  regions: Region[];
}

export type RegistrationConflict = 'phone' | 'email';

export type RegistrationResult =
  | { ok: true; manager: RegionalManagerAccount; temporaryPassword: string }
  | { ok: false; conflicts: RegistrationConflict[] };

export async function fetchRegionalManagers(): Promise<RegionalManagersData> {
  await mockDelay();
  return { managers, regions: REGIONS };
}

export async function fetchRegions(): Promise<Region[]> {
  return (await fetchRegionalManagers()).regions;
}

/** A region can have several Regional Managers. Only the phone and email must be unique. */
export async function registerRegionalManager(input: RegionalManagerInput): Promise<RegistrationResult> {
  await mockDelay();
  const conflicts: RegistrationConflict[] = [];
  if (managers.some((m) => m.phone === input.phone)) conflicts.push('phone');
  if (managers.some((m) => m.email.toLowerCase() === input.email.toLowerCase())) conflicts.push('email');
  if (conflicts.length > 0) return { ok: false, conflicts };

  const region = REGIONS.find((r) => r.id === input.regionId)?.name ?? '';
  const manager = { ...input, region, id: `rm-${managers.length + 1}`, isActive: true };
  managers = [...managers, manager];
  return { ok: true, manager, temporaryPassword: 'Sample-7pQ2xK' };
}

async function setActive(id: string, isActive: boolean): Promise<void> {
  await mockDelay();
  managers = managers.map((m) => (m.id === id ? { ...m, isActive } : m));
}

/** The reason is kept in the server's audit records. */
export async function suspendRegionalManager(id: string, _reason: string): Promise<void> {
  await setActive(id, false);
}

export async function activateRegionalManager(id: string): Promise<void> {
  await setActive(id, true);
}
