import type { NationalOverview } from '../types';
import { mockDelay } from './client';

const MOCK_OVERVIEW: NationalOverview = {
  approvedDepartures: 1284,
  flaggedDepartures: 17,
  faresCollectedEtb: 2_460_000,
  activeRoutes: 96,
  activity: [
    { tripId: 'TRP-10482', origin: 'Addis Ababa', destination: 'Hawassa', station: 'Mercato', plateNo: 'AA-3-48210', departedAt: '06:40', status: 'Approved' },
    { tripId: 'TRP-10483', origin: 'Addis Ababa', destination: 'Bahir Dar', station: 'Lamberet', plateNo: 'AA-2-77104', departedAt: '06:55', status: 'Boarding' },
    { tripId: 'TRP-10486', origin: 'Addis Ababa', destination: 'Adama', station: 'Kality', plateNo: 'AA-3-10093', departedAt: '07:10', status: 'Flagged' },
    { tripId: 'TRP-10490', origin: 'Addis Ababa', destination: 'Dire Dawa', station: 'Mercato', plateNo: 'AA-1-55820', departedAt: '07:25', status: 'Departed' },
    { tripId: 'TRP-10495', origin: 'Addis Ababa', destination: 'Gondar', station: 'Lamberet', plateNo: 'AA-2-30117', departedAt: '07:40', status: 'Locked', lockRemaining: '09:42' },
  ],
};

export async function fetchNationalOverview(): Promise<NationalOverview> {
  await mockDelay();
  return MOCK_OVERVIEW;
}
