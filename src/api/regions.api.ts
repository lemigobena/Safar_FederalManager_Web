import type { RegionalManagerAccount, RegionalManagerInput } from '../types';
import { recordAudit } from './audit.api';
import { mockDelay } from './client';
import { REGIONS } from './regions';

let managers: RegionalManagerAccount[] = [
  { id: 'USR-00112', name: 'Hire Bikila', phone: '+251911430982', email: 'hire.bikila@mol.gov.et', region: 'Oromia', preferredLang: 'AO', isActive: true },
  { id: 'USR-00118', name: 'Selam Girma', phone: '+251913778204', email: 'selam.girma@mol.gov.et', region: 'Amhara', preferredLang: 'AM', isActive: true },
  { id: 'USR-00124', name: 'Dawit Alemu', phone: '+251910562318', email: 'dawit.alemu@mol.gov.et', region: 'Sidama', preferredLang: 'AM', isActive: true },
  { id: 'USR-00097', name: 'Hanna Yosef', phone: '+251911204997', email: 'hanna.yosef@mol.gov.et', region: 'Addis Ababa City Administration', preferredLang: 'AM', isActive: false },
];
let nextUserNumber = 231;

export interface RegionalManagersData {
  managers: RegionalManagerAccount[];
  regions: string[];
}

export type RegistrationConflict = 'phone' | 'email' | 'region';

export type RegistrationResult =
  | { ok: true; manager: RegionalManagerAccount }
  | { ok: false; conflicts: RegistrationConflict[] };

export type StatusResult = { ok: true } | { ok: false; conflict: 'region' };

function hasActiveManager(region: string): boolean {
  return managers.some((m) => m.isActive && m.region === region);
}

export async function fetchRegionalManagers(): Promise<RegionalManagersData> {
  await mockDelay();
  return { managers, regions: REGIONS };
}

export async function registerRegionalManager(input: RegionalManagerInput, actorName: string): Promise<RegistrationResult> {
  await mockDelay();
  const conflicts: RegistrationConflict[] = [];
  if (managers.some((m) => m.phone === input.phone)) conflicts.push('phone');
  if (managers.some((m) => m.email.toLowerCase() === input.email.toLowerCase())) conflicts.push('email');
  if (hasActiveManager(input.region)) conflicts.push('region');
  if (conflicts.length > 0) return { ok: false, conflicts };

  const manager = { ...input, id: `USR-${String(nextUserNumber++).padStart(5, '0')}`, isActive: true };
  managers = [...managers, manager];
  recordAudit({
    actor: actorName, action: 'CREATE', entityType: 'Users', entityId: manager.id, oldValue: '',
    newValue: `Regional Manager ${manager.name}, ${manager.region}`,
  });
  return { ok: true, manager };
}

/** Deactivation is a soft delete (SRS 3.5), so an account can be restored while its region is free. */
export async function setRegionalManagerActive(id: string, isActive: boolean, actorName: string): Promise<StatusResult> {
  await mockDelay();
  const target = managers.find((m) => m.id === id);
  if (!target) throw new Error(`Regional Manager ${id} not found`);
  if (isActive && hasActiveManager(target.region)) return { ok: false, conflict: 'region' };
  managers = managers.map((m) => (m.id === id ? { ...m, isActive } : m));
  recordAudit({
    actor: actorName, action: isActive ? 'RESTORE' : 'DEACTIVATE', entityType: 'Users', entityId: id,
    oldValue: isActive ? 'Deactivated' : 'Active', newValue: isActive ? 'Active' : 'Deactivated',
  });
  return { ok: true };
}
