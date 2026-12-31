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

/** Counts for a group of trips. Seat sales and revenue are not part of the Federal Manager's view. */
export interface Figures {
  departures: number;
  /** Departures to a station in another region. */
  interRegional: number;
  /** Departures with no reported delay. */
  onTime: number;
  cancelled: number;
}

/** Trips from one region. An inter-regional trip counts under the region it leaves. */
export interface RegionFigures extends Figures {
  regionId: string;
  region: string;
}

/** Trips from one region to a different one. */
export interface CorridorFigures extends Figures {
  from: string;
  to: string;
}

export interface DailyFigures extends Figures {
  date: string;
}

/** Where passengers asked to travel, and how many trips ran the same way. */
export interface RegionDemand {
  from: string;
  to: string;
  requests: number;
  seatsRequested: number;
  departures: number;
}

/** Vehicle checks and driver licences as they are today. */
export interface RegionSafety {
  region: string;
  vehicles: number;
  passed: number;
  pending: number;
  suspended: number;
  drivers: number;
  expiredLicences: number;
}

/** Who runs the region and its stations today. */
export interface RegionCoverage {
  region: string;
  activeManagers: number;
  stations: number;
  stationsWithoutManager: number;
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
  /** The same number of days just before `from`. */
  previous: Figures;
  days: DailyFigures[];
  regions: RegionFigures[];
  corridors: CorridorFigures[];
  demand: RegionDemand[];
  safety: RegionSafety[];
  coverage: RegionCoverage[];
  managers: ManagerActivity[];
}

export interface FederalOverview {
  today: Figures;
  activeManagers: number;
  suspendedManagers: number;
  regions: (RegionFigures & { activeManagers: number })[];
  /** Busiest region pairs over the last seven days, busiest first. */
  corridors: CorridorFigures[];
}

export interface FederalUser {
  id: string;
  name: string;
  email: string;
}
