export type Language = 'EN' | 'AM' | 'AO';

export interface RegionalManagerAccount {
  id: string;
  name: string;
  phone: string;
  email: string;
  region: string;
  preferredLang: Language;
  isActive: boolean;
}

export type RegionalManagerInput = Omit<RegionalManagerAccount, 'id' | 'isActive'>;

export interface OfficialRoute {
  id: string;
  origin: string;
  destination: string;
  stops: number;
  officialFareEtb: number;
  lastChanged: string;
  changedBy: string;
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

export type TripStatus =
  | 'Announced'
  | 'Boarding'
  | 'Approved'
  | 'Departed'
  | 'Arrived'
  | 'Delayed'
  | 'Rejected'
  | 'Cancelled';

/** What the national feed shows: a trip status, an unapproved departure, or a live seat lock. */
export type ActivityStatus = TripStatus | 'Flagged' | 'Locked';

export interface NationalActivity {
  tripId: string;
  origin: string;
  destination: string;
  station: string;
  plateNo: string;
  departedAt: string;
  status: ActivityStatus;
  /** Time left on a seat lock as mm:ss. Only set when status is Locked. */
  lockRemaining?: string;
}

export interface NationalOverview {
  approvedDepartures: number;
  flaggedDepartures: number;
  faresCollectedEtb: number;
  activeRoutes: number;
  activity: NationalActivity[];
}

export interface FederalUser {
  id: string;
  name: string;
  email: string;
}
