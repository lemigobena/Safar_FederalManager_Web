export type Language = 'EN' | 'AM' | 'AO';

export interface RegionalManagerAccount {
  id: string;
  name: string;
  email: string;
  region: string;
  stationsCount: number;
}

export interface OfficialRoute {
  id: string;
  origin: string;
  destination: string;
  officialFareEtb: number;
  distanceKm: number;
}

export interface AuditEntry {
  id: number;
  entityType: string;
  entityId: string;
  action: string;
  actorRole: string;
  channel: string;
  createdAt: string;
}
