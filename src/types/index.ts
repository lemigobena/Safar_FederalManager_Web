export type Language = 'EN' | 'AM' | 'AO';

export interface Region {
  id: string;
  name: string;
}

export interface RegionalManagerAccount {
  id: string;
  name: string;
  phone: string;
  email: string;
  regionId: string;
  region: string;
  preferredLang: Language;
  isActive: boolean;
}

export type RegionalManagerInput = Omit<RegionalManagerAccount, 'id' | 'region' | 'isActive'>;

/** What was sold and collected for a group of departures. */
export interface Figures {
  departures: number;
  /** Departures to a station in another region. */
  interRegional: number;
  seatsOffered: number;
  seatsSold: number;
  revenueEtb: number;
  refunds: number;
  refundedEtb: number;
}

/** Departures from one region. An inter-regional trip counts under the region it leaves. */
export interface RegionFigures extends Figures {
  regionId: string;
  region: string;
  activeManagers: number;
}

/** Departures from one region to a different one. */
export interface CorridorFigures extends Figures {
  from: string;
  to: string;
}

export interface DailyFigures extends Figures {
  date: string;
}

export interface ManagerActivity {
  id: string;
  name: string;
  region: string;
  isActive: boolean;
  /** Station Managers assigned and removed in the period. */
  assigned: number;
  removed: number;
  /** ISO time of the last recorded action in the period. */
  lastActionAt: string | null;
}

export interface FederalReport {
  from: string;
  to: string;
  /** Empty when the report covers every region. */
  regionId: string;
  totals: Figures;
  days: DailyFigures[];
  regions: RegionFigures[];
  corridors: CorridorFigures[];
  managers: ManagerActivity[];
}

export interface FederalOverview {
  today: Figures;
  activeManagers: number;
  suspendedManagers: number;
  regions: RegionFigures[];
  /** Busiest region pairs over the last seven days, busiest first. */
  corridors: CorridorFigures[];
}

export interface FederalUser {
  id: string;
  name: string;
  email: string;
}
