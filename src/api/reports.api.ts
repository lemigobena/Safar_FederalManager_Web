import type { FederalReport } from '../types';
import type { IsoDate } from '../utils/dates';
import { mockDelay } from './client';
import { sampleFigures } from './figures.mock';
import { fetchRegionalManagers } from './managers.api';

export interface ReportFilters {
  from: IsoDate;
  to: IsoDate;
  /** Empty means every region. */
  regionId: string;
}

/** Everything the report types need for one period, so switching type needs no new request. */
export async function fetchFederalReport({ from, to, regionId }: ReportFilters): Promise<FederalReport> {
  await mockDelay();
  const { managers } = await fetchRegionalManagers();
  const inScope = managers.filter((m) => !regionId || m.regionId === regionId);
  const { totals, regions, corridors, days } = sampleFigures(from, to, regionId);
  return {
    from, to, regionId, totals, corridors, days,
    regions: regions.map((r) => ({
      ...r, activeManagers: managers.filter((m) => m.isActive && m.regionId === r.regionId).length,
    })),
    managers: inScope.map(({ id, name, region, isActive }) => ({ id, name, region, isActive, assigned: 0, removed: 0, lastActionAt: null })),
  };
}
