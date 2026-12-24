import type { FederalOverview } from '../types';
import { addDays, todayInAddisAbaba } from '../utils/dates';
import { mockDelay } from './client';
import { sampleFigures } from './figures.mock';
import { fetchRegionalManagers } from './managers.api';

export async function fetchFederalOverview(): Promise<FederalOverview> {
  await mockDelay();
  const { managers } = await fetchRegionalManagers();
  const today = todayInAddisAbaba();
  const { totals, regions } = sampleFigures(today, today, '');
  const activeIn = (regionId: string) => managers.filter((m) => m.isActive && m.regionId === regionId).length;
  return {
    today: totals,
    activeManagers: managers.filter((m) => m.isActive).length,
    suspendedManagers: managers.filter((m) => !m.isActive).length,
    regions: regions.map((r) => ({ ...r, activeManagers: activeIn(r.regionId) })),
    corridors: sampleFigures(addDays(today, -6), today, '').corridors.slice(0, 5),
  };
}
