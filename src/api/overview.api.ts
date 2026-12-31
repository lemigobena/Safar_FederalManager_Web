import type { FederalOverview } from '../types';
import { request } from './client';

export function fetchFederalOverview(): Promise<FederalOverview> {
  return request<FederalOverview>('/api/federal-managers/overview');
}
