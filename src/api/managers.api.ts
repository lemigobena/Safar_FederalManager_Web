import type { Region, RegionalManagerAccount, RegionalManagerInput } from '../types';
import { ApiError, request } from './client';

const PATH = '/api/federal-managers/regional-managers';

export interface RegionalManagersData {
  managers: RegionalManagerAccount[];
  regions: Region[];
}

export type RegistrationConflict = 'phone' | 'email';
export type RegistrationResult =
  | { ok: true; manager: RegionalManagerAccount; temporaryPassword: string }
  | { ok: false; conflicts: RegistrationConflict[] };

export function fetchRegionalManagers(): Promise<RegionalManagersData> {
  return request<RegionalManagersData>(PATH);
}

export async function fetchRegions(): Promise<Region[]> {
  return (await fetchRegionalManagers()).regions;
}

/** A region can have several Regional Managers. Only the phone and email must be unique. */
export async function registerRegionalManager(input: RegionalManagerInput): Promise<RegistrationResult> {
  try {
    const created = await request<{ manager: RegionalManagerAccount; temporaryPassword: string }>(PATH, {
      method: 'POST',
      body: input,
    });
    return { ok: true, ...created };
  } catch (error) {
    if (error instanceof ApiError && error.code === 'ACCOUNT_ALREADY_EXISTS') {
      return { ok: false, conflicts: error.details.fields as RegistrationConflict[] };
    }
    throw error;
  }
}

/** The reason is kept in the server's audit records. */
export async function suspendRegionalManager(id: string, reason: string): Promise<void> {
  await request(`${PATH}/${id}/suspend`, { method: 'POST', body: { reason } });
}

export async function activateRegionalManager(id: string): Promise<void> {
  await request(`${PATH}/${id}/activate`, { method: 'POST' });
}
