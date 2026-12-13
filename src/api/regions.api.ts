import type { OfficialRoute, RegionalManagerAccount } from '../types';

export const INITIAL_REGIONAL_MANAGERS: RegionalManagerAccount[] = [
  { id: 'rm-1', name: 'Chaltu Lemma', email: 'chaltu.rm@safar.gov.et', region: 'Oromia', stationsCount: 14 },
  { id: 'rm-2', name: 'Tewodros Ayele', email: 'tewodros.rm@safar.gov.et', region: 'Amhara', stationsCount: 11 },
  { id: 'rm-3', name: 'Selam Yohannes', email: 'selam.rm@safar.gov.et', region: 'Sidama', stationsCount: 6 },
];

export const INITIAL_OFFICIAL_ROUTES: OfficialRoute[] = [
  { id: 'rt-101', origin: 'Addis Ababa', destination: 'Hawassa', officialFareEtb: 650, distanceKm: 275 },
  { id: 'rt-102', origin: 'Addis Ababa', destination: 'Bahir Dar', officialFareEtb: 1200, distanceKm: 565 },
  { id: 'rt-103', origin: 'Addis Ababa', destination: 'Jimma', officialFareEtb: 780, distanceKm: 352 },
  { id: 'rt-104', origin: 'Addis Ababa', destination: 'Dire Dawa', officialFareEtb: 1100, distanceKm: 453 },
];
