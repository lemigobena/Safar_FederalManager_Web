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

export interface Station {
  id: string;
  name: string;
  city: string;
  region: string;
  isActive: boolean;
}

export type StationInput = Pick<Station, 'name' | 'city' | 'region'>;

export interface OfficialRoute {
  id: string;
  /** City names, as passengers know the route. */
  origin: string;
  destination: string;
  originStationId: string;
  originStation: string;
  destinationStationId: string;
  destinationStation: string;
  stops: number;
  officialFareEtb: number;
  lastChanged: string;
  changedBy: string;
  isActive: boolean;
}

export type AuditAction =
  | 'CREATE'
  | 'UPDATE'
  | 'APPROVE'
  | 'REJECT'
  | 'FLAG'
  | 'CORRECT'
  | 'REVIEW'
  | 'DEACTIVATE'
  | 'RESTORE';

export interface AuditEntry {
  id: string;
  /** UTC, as YYYY-MM-DD HH:MM:SS. */
  timestamp: string;
  actor: string;
  action: AuditAction;
  entityType: string;
  entityId: string;
  oldValue: string;
  newValue: string;
  reason?: string;
  channel: string;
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
