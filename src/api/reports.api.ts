import type { FederalReport } from '../types';
import type { IsoDate } from '../utils/dates';
import { request } from './client';

/** The longest period the server reports on at once. */
export const MAX_REPORT_DAYS = 366;

export interface ReportFilters {
  from: IsoDate;
  to: IsoDate;
  /** Empty means every region. */
  regionId: string;
}

/** Everything the report types need for one period, so switching type needs no new request. */
export function fetchFederalReport({ from, to, regionId }: ReportFilters): Promise<FederalReport> {
  const query = new URLSearchParams({ from, to, ...(regionId && { regionId }) });
  return request<FederalReport>(`/api/federal-managers/reports?${query}`);
}
