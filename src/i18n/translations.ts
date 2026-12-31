import type { FlagStatus, ReviewOutcome } from '../api/flagged.api';
import type { ReportGrouping, ReportType } from '../api/reports.api';
import type { TripFlag } from '../api/reports.mock';
import type { ActivityStatus, Language } from '../types';

export type SectionKey = 'national' | 'governance' | 'reports' | 'compliance' | 'audit';

export type ReportColumn =
  | 'period'
  | 'station'
  | 'region'
  | 'approved'
  | 'rejected'
  | 'flagged'
  | 'route'
  | 'trips'
  | 'passengers'
  | 'occupancy'
  | 'trip'
  | 'departed'
  | 'plate'
  | 'driver'
  | 'hour'
  | 'requested'
  | 'offered'
  | 'difference'
  | 'balance'
  | 'approvals'
  | 'averageMinutes'
  | 'collected'
  | 'refunded'
  | 'net'
  | 'correctedAt'
  | 'correctedBy'
  | 'reason';

export interface Translations {
  roleLabel: string;
  signOut: string;
  languageSwitcher: string;
  primaryNavigation: string;
  sections: Record<SectionKey, string>;
  nav: {
    dashboard: string;
    regionalManagers: string;
    stations: string;
    fares: string;
    reports: string;
    flagged: string;
    audit: string;
  };
  common: {
    loading: string;
    loadFailed: string;
    retry: string;
    cancel: string;
    close: string;
    saving: string;
    saveFailed: string;
  };
  login: {
    portal: string;
    taglineLine1: string;
    taglineLine2: string;
    ministry: string;
    heading: string;
    subtitle: string;
    email: string;
    password: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    provisioned: string;
    noSelfRegistration: string;
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    invalidCredentials: (attemptsLeft: number) => string;
    lockedOut: (minutes: number) => string;
    unavailable: string;
  };
  overview: {
    title: string;
    allRegions: string;
    today: string;
    approvedDepartures: string;
    flaggedDepartures: string;
    faresCollected: string;
    activeRoutes: string;
    unitToday: string;
    unitNational: string;
    activityTitle: string;
    activitySubtitle: string;
    trip: string;
    route: string;
    station: string;
    plate: string;
    departed: string;
    status: string;
    empty: string;
  };
  managers: {
    title: string;
    subtitle: string;
    counts: (total: number, active: number, deactivated: number) => string;
    register: string;
    tableTitle: string;
    tableSubtitle: string;
    name: string;
    region: string;
    phone: string;
    status: string;
    actions: string;
    active: string;
    deactivated: string;
    deactivate: string;
    restore: string;
    empty: string;
    awaitingTitle: string;
    awaitingSubtitle: string;
    awaitingNone: string;
    registerTitle: string;
    registerSubtitle: string;
    fullName: string;
    phoneLabel: string;
    email: string;
    chooseRegion: string;
    preferredLanguage: string;
    passwordHint: string;
    nameRequired: string;
    phoneInvalid: string;
    phoneTaken: string;
    emailInvalid: string;
    emailTaken: string;
    regionRequired: string;
    regionTaken: (region: string) => string;
    deactivateTitle: (name: string) => string;
    roleAndRegion: (region: string) => string;
    deactivateText: (region: string) => string;
    deactivateNote: string;
    registered: (name: string, region: string) => string;
    deactivatedNotice: (name: string, region: string) => string;
    restoredNotice: (name: string, region: string) => string;
  };
  fares: {
    title: string;
    subtitle: string;
    banner: string;
    tableTitle: string;
    tableSubtitle: string;
    route: string;
    stops: string;
    officialFare: string;
    lastChanged: string;
    changedBy: string;
    actions: string;
    edit: string;
    empty: string;
    editTitle: string;
    stopCount: (stops: number) => string;
    currentFare: string;
    newFare: string;
    currentStops: string;
    newStops: string;
    reason: string;
    warningIntro: string;
    warningEntry: (change: string) => string;
    save: string;
    fareInvalid: string;
    fareTooHigh: (max: string) => string;
    stopsInvalid: (max: number) => string;
    nothingChanged: string;
    reasonRequired: string;
    saved: Record<'CREATE' | 'UPDATE' | 'DEACTIVATE' | 'RESTORE', (name: string) => string>;
    addRoute: string;
    addRouteSubtitle: string;
    origin: string;
    destination: string;
    chooseStation: string;
    fareLabel: string;
    stopsLabel: string;
    stationRequired: string;
    sameStation: string;
    routeTaken: string;
    stationInactive: string;
    deactivateText: string;
    deactivateNote: string;
  };
  filters: {
    label: string;
    route: string;
    allRoutes: string;
    period: string;
    region: string;
    station: string;
    allRegions: string;
    allStations: string;
    noMatch: string;
    periodTitle: string;
    periodSubtitle: string;
    from: string;
    to: string;
    apply: string;
    dateRequired: string;
    endBeforeStart: string;
  };
  reports: {
    title: string;
    subtitle: string;
    scope: string;
    national: string;
    exportNote: string;
    reportNumber: (n: number) => string;
    view: string;
    rowCount: (n: number) => string;
    sortHint: string;
    exportCsv: string;
    exportPdf: string;
    groupBy: string;
    grouping: Record<ReportGrouping, string>;
    exportFailed: string;
    emptyTitle: (period: string) => string;
    emptyText: string;
    generated: (date: string, name: string) => string;
    types: Record<ReportType, { title: string; summary: string }>;
    columns: Record<ReportColumn, string>;
    balance: Record<'shortage' | 'oversupply' | 'balanced', string>;
  };
  flagged: {
    title: string;
    subtitle: string;
    kpiFlagged: string;
    kpiCorrected: string;
    kpiAwaiting: string;
    unitNational: string;
    unitByStation: string;
    unitOpen: string;
    tableTitle: string;
    tableSubtitle: string;
    exportList: string;
    trip: string;
    plate: string;
    driverNid: string;
    departed: string;
    passengers: string;
    flagType: string;
    allFlagTypes: string;
    finding: string;
    status: string;
    allStatuses: string;
    actions: string;
    inspect: string;
    inspectSubtitle: string;
    correctionTitle: string;
    reviewsTitle: string;
    addReview: string;
    note: string;
    noteRequired: string;
    noteWarning: string;
    saveReview: string;
    emptyTitle: string;
    flagTypes: Record<TripFlag['type'], string>;
    statuses: Record<FlagStatus, string>;
    outcomes: Record<ReviewOutcome, string>;
    outcomeHints: Record<ReviewOutcome, string>;
    viewHistory: string;
    emptyText: (period: string) => string;
    reviewed: (tripId: string) => string;
  };
  stations: {
    title: string;
    subtitle: string;
    add: string;
    addSubtitle: string;
    name: string;
    city: string;
    activeRoutes: string;
    tableTitle: string;
    tableSubtitle: string;
    empty: string;
    nameRequired: string;
    cityRequired: string;
    nameTaken: string;
    deactivateText: string;
    deactivateNote: string;
    counts: (total: number, active: number, deactivated: number) => string;
    inUse: (name: string, routes: number) => string;
    saved: Record<'CREATE' | 'DEACTIVATE' | 'RESTORE', (name: string) => string>;
  };
  audit: {
    title: string;
    subtitle: string;
    banner: string;
    tableTitle: string;
    tableSubtitle: string;
    timestamp: string;
    actor: string;
    action: string;
    entity: string;
    change: string;
    channel: string;
    recordId: string;
    recordPlaceholder: string;
    oldValue: string;
    newValue: string;
    reason: string;
    allActors: string;
    allEntities: string;
    allChannels: string;
    appendOnly: string;
    exportLog: string;
    showMore: string;
    emptyTitle: string;
    showing: (shown: number, total: number) => string;
    emptyText: (period: string) => string;
  };
  status: Record<ActivityStatus, string>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  EN: {
    roleLabel: 'Federal Manager',
    signOut: 'Sign out',
    languageSwitcher: 'Language',
    primaryNavigation: 'Primary navigation',
    sections: {
      national: 'National',
      governance: 'Governance',
      reports: 'Reports',
      compliance: 'Compliance',
      audit: 'Audit',
    },
    nav: {
      dashboard: 'Dashboard',
      regionalManagers: 'Regional Managers',
      stations: 'Stations',
      fares: 'Official Fares',
      reports: 'Ministry Reports',
      flagged: 'Flagged Trips',
      audit: 'Audit Log',
    },
    common: {
      loading: 'Loading…',
      loadFailed: 'This page could not be loaded.',
      retry: 'Try again',
      cancel: 'Cancel',
      close: 'Close',
      saving: 'Saving…',
      saveFailed: 'The change could not be saved. Try again.',
    },
    login: {
      portal: 'Federal Manager Portal',
      taglineLine1: 'Intercity Transportation Coordination',
      taglineLine2: 'and Departure Management System',
      ministry: 'Ministry of Logistics',
      heading: 'Sign in',
      subtitle: 'Federal Manager access — national scope',
      email: 'Email',
      password: 'Password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      submit: 'Sign in',
      submitting: 'Signing in…',
      provisioned: 'Accounts are provisioned by the Developer role.',
      noSelfRegistration: 'Self-registration is disabled.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address, such as name@mol.gov.et.',
      passwordRequired: 'Enter your password.',
      invalidCredentials: (n) =>
        `Invalid credentials. ${n} ${n === 1 ? 'attempt' : 'attempts'} remaining before a 15-minute lockout.`,
      lockedOut: (m) =>
        `Account locked after too many failed attempts. Try again in ${m} ${m === 1 ? 'minute' : 'minutes'}.`,
      unavailable: 'Sign-in is unavailable right now. Try again.',
    },
    overview: {
      title: 'National Overview',
      allRegions: 'All regions',
      today: 'Today',
      approvedDepartures: 'Approved departures',
      flaggedDepartures: 'Flagged departures',
      faresCollected: 'Fares collected',
      activeRoutes: 'Active routes',
      unitToday: 'today',
      unitNational: 'national',
      activityTitle: 'Recent national activity',
      activitySubtitle: 'Live feed across all regions',
      trip: 'Trip',
      route: 'Route',
      station: 'Station',
      plate: 'Plate',
      departed: 'Departed',
      status: 'Status',
      empty: 'No departures have been recorded today.',
    },
    managers: {
      title: 'Regional Manager Accounts',
      subtitle: 'The Federal Manager registers and deactivates one tier below only — never a Station Manager',
      counts: (total, active, deactivated) =>
        `${total} ${total === 1 ? 'account' : 'accounts'} · ${active} active · ${deactivated} deactivated`,
      register: 'Register regional manager',
      tableTitle: 'Accounts one tier below',
      tableSubtitle: 'Every registration and deactivation is written to Audit_Logs',
      name: 'Regional Manager',
      region: 'Region / City Administration',
      phone: 'Phone',
      status: 'Status',
      actions: 'Actions',
      active: 'Active',
      deactivated: 'Deactivated',
      deactivate: 'Deactivate',
      restore: 'Restore',
      empty: 'No Regional Managers have been registered yet.',
      awaitingTitle: 'Regions awaiting a Regional Manager',
      awaitingSubtitle: 'No account exists one tier below for these jurisdictions — national reports exclude them',
      awaitingNone: 'Every region has a Regional Manager account.',
      registerTitle: 'Register Regional Manager',
      registerSubtitle: 'Creates an account one tier below',
      fullName: 'Full name',
      phoneLabel: 'Phone (E.164)',
      email: 'Email',
      chooseRegion: 'Choose a region',
      preferredLanguage: 'Preferred language',
      passwordHint: 'No password is set here — the invitee creates one on first sign-in.',
      nameRequired: 'Enter the full name.',
      phoneInvalid: 'Enter an Ethiopian mobile number, such as +251914338756.',
      phoneTaken: 'A user with this phone already exists. Phone must be unique per user.',
      emailInvalid: 'Enter a valid email address, such as name@mol.gov.et.',
      emailTaken: 'A user with this email already exists. Email must be unique per user.',
      regionRequired: 'Choose a region.',
      regionTaken: (region) => `${region} already has an active Regional Manager.`,
      deactivateTitle: (name) => `Deactivate ${name}?`,
      roleAndRegion: (region) => `Regional Manager · ${region}`,
      deactivateText: (region) =>
        `${region} will have no active Regional Manager until a replacement is registered. Station Managers in the region keep their accounts and continue working.`,
      deactivateNote:
        'Soft delete — the account and its audit history are preserved. The account can be restored later.',
      registered: (name, region) => `Regional Manager registered — ${name}, ${region}`,
      deactivatedNotice: (name, region) => `Regional Manager deactivated — ${name}, ${region}`,
      restoredNotice: (name, region) => `Regional Manager restored — ${name}, ${region}`,
    },
    fares: {
      title: 'Official Fares',
      subtitle: 'Fares are set by the Federal Manager only — no other role may override them',
      banner: 'Every change to a fare or its stops writes an UPDATE entry to Audit_Logs, preserving the previous value.',
      tableTitle: 'Official fare editor',
      tableSubtitle: 'Route fares in ETB — read-only for every other role',
      route: 'Route',
      stops: 'Stops',
      officialFare: 'Official fare',
      lastChanged: 'Last changed',
      changedBy: 'Changed by',
      actions: 'Actions',
      edit: 'Edit',
      empty: 'No official routes have been set up yet.',
      editTitle: 'Edit official fare and stops',
      stopCount: (stops) => `${stops} ${stops === 1 ? 'stop' : 'stops'}`,
      currentFare: 'Current fare',
      newFare: 'New fare (ETB)',
      currentStops: 'Current stops',
      newStops: 'New number of stops',
      reason: 'Reason for change (required)',
      warningIntro: 'This change is appended to Audit_Logs as',
      warningEntry: (change) => `${change} and can never be edited or deleted.`,
      save: 'Save changes',
      fareInvalid: 'Enter a fare above 0 ETB with at most two decimals, such as 465.00.',
      fareTooHigh: (max) => `Enter a fare of ${max} or less.`,
      stopsInvalid: (max) => `Enter a whole number of stops from 0 to ${max}.`,
      nothingChanged: 'Change the fare or the number of stops before saving.',
      reasonRequired: 'Enter the reason for this change.',
      saved: {
        CREATE: (name) => `Official route added — ${name}`,
        UPDATE: (name) => `Official route updated — ${name}`,
        DEACTIVATE: (name) => `Official route deactivated — ${name}`,
        RESTORE: (name) => `Official route restored — ${name}`,
      },
      addRoute: 'Add route',
      addRouteSubtitle: 'Creates an official route with its fare',
      origin: 'From station',
      destination: 'To station',
      chooseStation: 'Choose a station',
      fareLabel: 'Official fare (ETB)',
      stopsLabel: 'Number of stops',
      stationRequired: 'Choose a station.',
      sameStation: 'Choose a different station from the origin.',
      routeTaken: 'A route between these stations already exists.',
      stationInactive: 'This route cannot be restored until both of its stations are active.',
      deactivateText: 'Passengers can no longer book it and drivers can no longer announce trips on it. Trips already recorded are not changed.',
      deactivateNote: 'Soft delete — the route and its audit history are preserved. It can be restored later.',
    },
    filters: {
      label: 'Filters',
      route: 'Route',
      allRoutes: 'All routes',
      period: 'Period',
      region: 'Region',
      station: 'Station',
      allRegions: 'All regions',
      allStations: 'All stations',
      noMatch: 'No records match the selected filters.',
      periodTitle: 'Choose a period',
      periodSubtitle: 'Departures on these dates are included',
      from: 'From',
      to: 'To',
      apply: 'Apply period',
      dateRequired: 'Choose a date.',
      endBeforeStart: 'The end date must be on or after the start date.',
    },
    reports: {
      title: 'Ministry Reports',
      subtitle: 'Seven Ministry reports · scoped to the selected period · export to CSV or PDF',
      scope: 'Scope',
      national: 'National',
      exportNote: 'CSV · PDF export per report',
      reportNumber: (n) => `Report ${n}`,
      view: 'View',
      rowCount: (n) => `${n} ${n === 1 ? 'row' : 'rows'}`,
      sortHint: 'Choose a column heading to sort',
      exportCsv: 'Export CSV',
      exportPdf: 'Export PDF',
      groupBy: 'Group departures by',
      grouping: { day: 'By day', week: 'By week', month: 'By month' },
      exportFailed: 'The report could not be exported. Try again.',
      emptyTitle: (period) => `No records for ${period}`,
      emptyText: 'Reports are generated from stored departure records. Choose a wider period or another scope.',
      generated: (date, name) => `Generated ${date} by ${name}`,
      types: {
        departuresByStation: {
          title: 'Departures by station & period',
          summary: 'Approved, rejected and flagged departures per station, per day, week or month.',
        },
        departuresByRoute: {
          title: 'Departures by route',
          summary: 'Total trips, passengers carried and average seat occupancy per route.',
        },
        unapprovedDepartures: {
          title: 'Unapproved departures',
          summary: 'Trips flagged for departing without approval, with vehicle, driver and station.',
        },
        demandAndSupply: {
          title: 'Demand & supply by time of day',
          summary: 'Requested vs. offered seats per route and hour, highlighting shortages.',
        },
        approvalTime: {
          title: 'Approval processing time',
          summary: 'Average time from boarding to approval per station — monitors admin workload.',
        },
        paymentsAndRefunds: {
          title: 'Payments & refunds',
          summary: 'Fares collected and refunds issued per route and period.',
        },
        recordCorrections: {
          title: 'Record corrections',
          summary: 'Post-approval corrections made, showing who made them, when and why.',
        },
      },
      columns: {
        period: 'Period',
        station: 'Station',
        region: 'Region',
        approved: 'Approved',
        rejected: 'Rejected',
        flagged: 'Flagged',
        route: 'Route',
        trips: 'Trips',
        passengers: 'Passengers',
        occupancy: 'Occupancy (%)',
        trip: 'Trip',
        departed: 'Departed',
        plate: 'Plate',
        driver: 'Driver NID',
        hour: 'Hour',
        requested: 'Seats requested',
        offered: 'Seats offered',
        difference: 'Difference',
        balance: 'Balance',
        approvals: 'Approvals',
        averageMinutes: 'Average time (min)',
        collected: 'Collected (ETB)',
        refunded: 'Refunded (ETB)',
        net: 'Net (ETB)',
        correctedAt: 'Corrected at',
        correctedBy: 'Corrected by',
        reason: 'Reason',
      },
      balance: { shortage: 'Shortage', oversupply: 'Oversupply', balanced: 'Balanced' },
    },
    flagged: {
      title: 'Flagged Departures',
      subtitle: 'Trips that departed without an approval decision or with missing data — trip records are read-only at federal scope',
      kpiFlagged: 'Flagged in this period',
      kpiCorrected: 'Corrected',
      kpiAwaiting: 'Awaiting review',
      unitNational: 'national',
      unitByStation: 'by station mgr',
      unitOpen: 'open',
      tableTitle: 'Flagged departures',
      tableSubtitle: 'Corrections are recorded by the Station Manager; the original value is always preserved',
      exportList: 'Export list',
      trip: 'Trip',
      plate: 'Plate',
      driverNid: 'Driver NID',
      departed: 'Departed',
      passengers: 'Passengers',
      flagType: 'Flag',
      allFlagTypes: 'All flags',
      finding: 'Finding',
      status: 'Status',
      allStatuses: 'All statuses',
      actions: 'Actions',
      inspect: 'Inspect',
      inspectSubtitle: 'Flagged departure · trip details are read-only',
      correctionTitle: 'Station Manager correction',
      reviewsTitle: 'Review notes',
      addReview: 'Add a review note',
      note: 'Note (required)',
      noteRequired: 'Enter a review note.',
      noteWarning: 'This note is appended to Audit_Logs and can never be edited or deleted.',
      saveReview: 'Save review note',
      emptyTitle: 'No flagged departures in this period',
      flagTypes: { unapproved: 'Unapproved departure', missingData: 'Missing data' },
      statuses: { Flagged: 'Flagged', Corrected: 'Corrected', FalseAlarm: 'False alarm' },
      outcomes: { followUp: 'Follow-up', falseAlarm: 'False alarm' },
      outcomeHints: {
        followUp: 'The flag stays open for the station to resolve.',
        falseAlarm: 'The flag is cleared, and the trip and this note stay on record.',
      },
      viewHistory: 'View audit history of this trip',
      emptyText: (period) => `No departure from ${period} is missing an approval or required data.`,
      reviewed: (tripId) => `Review note saved — ${tripId}`,
    },
    stations: {
      title: 'Official Stations',
      subtitle: 'Stations used by routes, reports and Station Managers across the country',
      add: 'Add station',
      addSubtitle: 'Creates an official station in a region',
      name: 'Station',
      city: 'City',
      activeRoutes: 'Active routes',
      tableTitle: 'National station list',
      tableSubtitle: 'Every change is written to Audit_Logs',
      empty: 'No stations have been set up yet.',
      nameRequired: 'Enter the station name.',
      cityRequired: 'Enter the city.',
      nameTaken: 'This city already has a station with this name.',
      deactivateText: 'New routes can no longer use this station. Trips already recorded are not changed.',
      deactivateNote: 'Soft delete — the station and its audit history are preserved. It can be restored later.',
      counts: (total, active, deactivated) => `${total} ${total === 1 ? 'station' : 'stations'} · ${active} active · ${deactivated} deactivated`,
      inUse: (name, routes) => `${name} is used by ${routes} active ${routes === 1 ? 'route' : 'routes'}. Deactivate ${routes === 1 ? 'it' : 'them'} on the Official Fares page first.`,
      saved: {
        CREATE: (name) => `Station added — ${name}`,
        DEACTIVATE: (name) => `Station deactivated — ${name}`,
        RESTORE: (name) => `Station restored — ${name}`,
      },
    },
    audit: {
      title: 'Immutable Audit Trail',
      subtitle: 'Append-only — no role, including the Developer, may edit or delete an entry',
      banner: 'UPDATE and DELETE are revoked on Audit_Logs for every one of the seven roles.',
      tableTitle: 'Audit stream',
      tableSubtitle: 'Filter by entity, actor, channel, record or date range',
      timestamp: 'Timestamp (UTC)',
      actor: 'Actor',
      action: 'Action',
      entity: 'Entity',
      change: 'Old → New',
      channel: 'Channel',
      recordId: 'Record ID',
      recordPlaceholder: 'Trip or record ID',
      oldValue: 'Old value',
      newValue: 'New value',
      reason: 'Reason',
      allActors: 'All actors',
      allEntities: 'All entities',
      allChannels: 'All channels',
      appendOnly: 'Append-only · UPDATE / DELETE revoked',
      exportLog: 'Export log',
      showMore: 'Show more',
      emptyTitle: 'No audit entries match these filters',
      showing: (shown, total) => `Showing ${shown} of ${total} entries`,
      emptyText: (period) => `Nothing was recorded for these filters in ${period}.`,
    },
    status: {
      Announced: 'Announced',
      Boarding: 'Boarding',
      Approved: 'Approved',
      Departed: 'Departed',
      Arrived: 'Arrived',
      Delayed: 'Delayed',
      Rejected: 'Rejected',
      Cancelled: 'Cancelled',
      Flagged: 'Flagged',
      Locked: 'Locked',
    },
  },
  AM: {
    roleLabel: 'የፌዴራል ሥራ አስኪያጅ',
    signOut: 'ውጣ',
    languageSwitcher: 'ቋንቋ',
    primaryNavigation: 'ዋና ማውጫ',
    sections: {
      national: 'ብሔራዊ',
      governance: 'አስተዳደር',
      reports: 'ሪፖርቶች',
      compliance: 'ተገዢነት',
      audit: 'ኦዲት',
    },
    nav: {
      dashboard: 'ዳሽቦርድ',
      regionalManagers: 'የክልል ሥራ አስኪያጆች',
      stations: 'መናኸሪያዎች',
      fares: 'ኦፊሴላዊ ታሪፎች',
      reports: 'የሚኒስቴር ሪፖርቶች',
      flagged: 'ምልክት የተደረገባቸው ጉዞዎች',
      audit: 'የኦዲት መዝገብ',
    },
    common: {
      loading: 'በመጫን ላይ…',
      loadFailed: 'ይህን ገጽ መጫን አልተቻለም።',
      retry: 'እንደገና ሞክር',
      cancel: 'ሰርዝ',
      close: 'ዝጋ',
      saving: 'በማስቀመጥ ላይ…',
      saveFailed: 'ለውጡን ማስቀመጥ አልተቻለም። እንደገና ይሞክሩ።',
    },
    login: {
      portal: 'የፌዴራል ሥራ አስኪያጅ ፖርታል',
      taglineLine1: 'የከተማ አቋራጭ ትራንስፖርት ማስተባበሪያ',
      taglineLine2: 'እና የመነሻ አስተዳደር ሥርዓት',
      ministry: 'የሎጂስቲክስ ሚኒስቴር',
      heading: 'ግባ',
      subtitle: 'የፌዴራል ሥራ አስኪያጅ መግቢያ — ብሔራዊ ወሰን',
      email: 'ኢሜይል',
      password: 'የይለፍ ቃል',
      showPassword: 'የይለፍ ቃል አሳይ',
      hidePassword: 'የይለፍ ቃል ደብቅ',
      submit: 'ግባ',
      submitting: 'በመግባት ላይ…',
      provisioned: 'መለያዎች የሚፈጠሩት በDeveloper ሚና ነው።',
      noSelfRegistration: 'ራስን መመዝገብ አይቻልም።',
      emailRequired: 'የኢሜይል አድራሻዎን ያስገቡ።',
      emailInvalid: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ፣ ለምሳሌ name@mol.gov.et።',
      passwordRequired: 'የይለፍ ቃልዎን ያስገቡ።',
      invalidCredentials: (n) => `የተሳሳተ መረጃ። ለ15 ደቂቃ ከመቆለፉ በፊት ${n} ሙከራ ቀርቷል።`,
      lockedOut: (m) => `ከብዙ ያልተሳኩ ሙከራዎች በኋላ መለያው ተቆልፏል። ከ${m} ደቂቃ በኋላ እንደገና ይሞክሩ።`,
      unavailable: 'አሁን መግባት አይቻልም። እንደገና ይሞክሩ።',
    },
    overview: {
      title: 'ብሔራዊ አጠቃላይ እይታ',
      allRegions: 'ሁሉም ክልሎች',
      today: 'ዛሬ',
      approvedDepartures: 'የጸደቁ መነሻዎች',
      flaggedDepartures: 'ምልክት የተደረገባቸው መነሻዎች',
      faresCollected: 'የተሰበሰበ ታሪፍ',
      activeRoutes: 'ንቁ መስመሮች',
      unitToday: 'ዛሬ',
      unitNational: 'በአገር አቀፍ',
      activityTitle: 'የቅርብ ጊዜ ብሔራዊ እንቅስቃሴ',
      activitySubtitle: 'ከሁሉም ክልሎች የቀጥታ መረጃ',
      trip: 'ጉዞ',
      route: 'መስመር',
      station: 'መናኸሪያ',
      plate: 'ሰሌዳ',
      departed: 'የተነሳበት',
      status: 'ሁኔታ',
      empty: 'ዛሬ ምንም መነሻ አልተመዘገበም።',
    },
    managers: {
      title: 'የክልል ሥራ አስኪያጅ መለያዎች',
      subtitle: 'የፌዴራል ሥራ አስኪያጅ የሚመዘግበውና የሚያቦዝነው አንድ ደረጃ ዝቅ ያለውን ብቻ ነው — የመናኸሪያ ሥራ አስኪያጅን በፍጹም አይደለም',
      counts: (total, active, deactivated) => `${total} መለያዎች · ${active} ንቁ · ${deactivated} የቦዘኑ`,
      register: 'የክልል ሥራ አስኪያጅ መዝግብ',
      tableTitle: 'አንድ ደረጃ ዝቅ ያሉ መለያዎች',
      tableSubtitle: 'እያንዳንዱ ምዝገባና ማቦዘን በAudit_Logs ላይ ይመዘገባል',
      name: 'የክልል ሥራ አስኪያጅ',
      region: 'ክልል / የከተማ አስተዳደር',
      phone: 'ስልክ',
      status: 'ሁኔታ',
      actions: 'እርምጃዎች',
      active: 'ንቁ',
      deactivated: 'የቦዘነ',
      deactivate: 'አቦዝን',
      restore: 'መልስ',
      empty: 'እስካሁን የተመዘገበ የክልል ሥራ አስኪያጅ የለም።',
      awaitingTitle: 'የክልል ሥራ አስኪያጅ የሚጠብቁ ክልሎች',
      awaitingSubtitle: 'ለእነዚህ ክልሎች መለያ የለም — ብሔራዊ ሪፖርቶች አያካትቷቸውም',
      awaitingNone: 'ሁሉም ክልሎች የክልል ሥራ አስኪያጅ መለያ አላቸው።',
      registerTitle: 'የክልል ሥራ አስኪያጅ መዝግብ',
      registerSubtitle: 'አንድ ደረጃ ዝቅ ያለ መለያ ይፈጥራል',
      fullName: 'ሙሉ ስም',
      phoneLabel: 'ስልክ (E.164)',
      email: 'ኢሜይል',
      chooseRegion: 'ክልል ይምረጡ',
      preferredLanguage: 'ተመራጭ ቋንቋ',
      passwordHint: 'እዚህ የይለፍ ቃል አይቀመጥም — ተጋባዡ ለመጀመሪያ ጊዜ ሲገባ ይፈጥራል።',
      nameRequired: 'ሙሉ ስም ያስገቡ።',
      phoneInvalid: 'የኢትዮጵያ ሞባይል ቁጥር ያስገቡ፣ ለምሳሌ +251914338756።',
      phoneTaken: 'በዚህ ስልክ የተመዘገበ ተጠቃሚ አለ። ስልክ ለእያንዳንዱ ተጠቃሚ ልዩ መሆን አለበት።',
      emailInvalid: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ፣ ለምሳሌ name@mol.gov.et።',
      emailTaken: 'በዚህ ኢሜይል የተመዘገበ ተጠቃሚ አለ። ኢሜይል ለእያንዳንዱ ተጠቃሚ ልዩ መሆን አለበት።',
      regionRequired: 'ክልል ይምረጡ።',
      regionTaken: (region) => `${region} ንቁ የክልል ሥራ አስኪያጅ አለው።`,
      deactivateTitle: (name) => `${name} ይቦዝን?`,
      roleAndRegion: (region) => `የክልል ሥራ አስኪያጅ · ${region}`,
      deactivateText: (region) =>
        `ምትክ እስኪመዘገብ ድረስ ${region} ንቁ የክልል ሥራ አስኪያጅ አይኖረውም። በክልሉ ያሉ የመናኸሪያ ሥራ አስኪያጆች መለያቸውን ይዘው ሥራቸውን ይቀጥላሉ።`,
      deactivateNote: 'መለያውና የኦዲት ታሪኩ ይጠበቃሉ። መለያው በኋላ ሊመለስ ይችላል።',
      registered: (name, region) => `የክልል ሥራ አስኪያጅ ተመዝግቧል — ${name}, ${region}`,
      deactivatedNotice: (name, region) => `የክልል ሥራ አስኪያጅ ቦዝኗል — ${name}, ${region}`,
      restoredNotice: (name, region) => `የክልል ሥራ አስኪያጅ ተመልሷል — ${name}, ${region}`,
    },
    fares: {
      title: 'ኦፊሴላዊ ታሪፎች',
      subtitle: 'ታሪፍ የሚወስነው የፌዴራል ሥራ አስኪያጅ ብቻ ነው — ሌላ ሚና ሊቀይረው አይችልም',
      banner: 'እያንዳንዱ የታሪፍ ወይም የማቆሚያ ለውጥ የቀድሞውን ዋጋ ጠብቆ በAudit_Logs ላይ የUPDATE መዝገብ ይጽፋል።',
      tableTitle: 'የኦፊሴላዊ ታሪፍ ማስተካከያ',
      tableSubtitle: 'የመስመር ታሪፎች በETB — ለሌሎች ሚናዎች ለንባብ ብቻ',
      route: 'መስመር',
      stops: 'ማቆሚያዎች',
      officialFare: 'ኦፊሴላዊ ታሪፍ',
      lastChanged: 'መጨረሻ የተቀየረው',
      changedBy: 'የቀየረው',
      actions: 'እርምጃዎች',
      edit: 'አስተካክል',
      empty: 'እስካሁን የተዘጋጀ ኦፊሴላዊ መስመር የለም።',
      editTitle: 'ኦፊሴላዊ ታሪፍና ማቆሚያዎችን አስተካክል',
      stopCount: (stops) => `${stops} ማቆሚያ`,
      currentFare: 'የአሁኑ ታሪፍ',
      newFare: 'አዲስ ታሪፍ (ETB)',
      currentStops: 'የአሁኑ ማቆሚያዎች',
      newStops: 'አዲስ የማቆሚያ ብዛት',
      reason: 'የለውጡ ምክንያት (ያስፈልጋል)',
      warningIntro: 'ይህ ለውጥ በAudit_Logs ላይ የሚመዘገበው እንዲህ ነው፦',
      warningEntry: (change) => `${change} — ሊስተካከልም ሆነ ሊሰረዝ አይችልም።`,
      save: 'ለውጦችን አስቀምጥ',
      fareInvalid: 'ከ0 ETB በላይ የሆነ፣ ቢበዛ ሁለት አስርዮሽ ያለው ታሪፍ ያስገቡ፣ ለምሳሌ 465.00።',
      fareTooHigh: (max) => `${max} ወይም ከዚያ በታች የሆነ ታሪፍ ያስገቡ።`,
      stopsInvalid: (max) => `ከ0 እስከ ${max} ያለ ሙሉ የማቆሚያ ቁጥር ያስገቡ።`,
      nothingChanged: 'ከማስቀመጥዎ በፊት ታሪፉን ወይም የማቆሚያ ብዛቱን ይቀይሩ።',
      reasonRequired: 'የዚህን ለውጥ ምክንያት ያስገቡ።',
      saved: {
        CREATE: (name) => `ኦፊሴላዊ መስመር ተጨምሯል — ${name}`,
        UPDATE: (name) => `ኦፊሴላዊ መስመር ተቀይሯል — ${name}`,
        DEACTIVATE: (name) => `ኦፊሴላዊ መስመር ቦዝኗል — ${name}`,
        RESTORE: (name) => `ኦፊሴላዊ መስመር ተመልሷል — ${name}`,
      },
      addRoute: 'መስመር ጨምር',
      addRouteSubtitle: 'ኦፊሴላዊ መስመር ከነታሪፉ ይፈጥራል',
      origin: 'ከመናኸሪያ',
      destination: 'ወደ መናኸሪያ',
      chooseStation: 'መናኸሪያ ይምረጡ',
      fareLabel: 'ኦፊሴላዊ ታሪፍ (ETB)',
      stopsLabel: 'የማቆሚያ ብዛት',
      stationRequired: 'መናኸሪያ ይምረጡ።',
      sameStation: 'ከመነሻው የተለየ መናኸሪያ ይምረጡ።',
      routeTaken: 'በእነዚህ መናኸሪያዎች መካከል መስመር አለ።',
      stationInactive: 'ሁለቱም መናኸሪያዎች ንቁ እስኪሆኑ ድረስ ይህ መስመር ሊመለስ አይችልም።',
      deactivateText: 'ተሳፋሪዎች ሊይዙት፣ ሹፌሮችም ጉዞ ሊያሳውቁበት አይችሉም። የተመዘገቡ ጉዞዎች አይቀየሩም።',
      deactivateNote: 'መስመሩና የኦዲት ታሪኩ ይጠበቃሉ። በኋላ ሊመለስ ይችላል።',
    },
    filters: {
      label: 'ማጣሪያዎች',
      route: 'መስመር',
      allRoutes: 'ሁሉም መስመሮች',
      period: 'ጊዜ',
      region: 'ክልል',
      station: 'መናኸሪያ',
      allRegions: 'ሁሉም ክልሎች',
      allStations: 'ሁሉም መናኸሪያዎች',
      noMatch: 'ከተመረጡት ማጣሪያዎች ጋር የሚዛመድ መዝገብ የለም።',
      periodTitle: 'ጊዜ ይምረጡ',
      periodSubtitle: 'በእነዚህ ቀናት የተደረጉ ጉዞዎች ይካተታሉ',
      from: 'ከ',
      to: 'እስከ',
      apply: 'ጊዜውን ተግብር',
      dateRequired: 'ቀን ይምረጡ።',
      endBeforeStart: 'የመጨረሻው ቀን ከመጀመሪያው ቀን በፊት መሆን አይችልም።',
    },
    reports: {
      title: 'የሚኒስቴር ሪፖርቶች',
      subtitle: 'ሰባት የሚኒስቴር ሪፖርቶች · በተመረጠው ጊዜ የተወሰኑ · ወደ CSV ወይም PDF ይላኩ',
      scope: 'ወሰን',
      national: 'ብሔራዊ',
      exportNote: 'ለእያንዳንዱ ሪፖርት CSV · PDF',
      reportNumber: (n) => `ሪፖርት ${n}`,
      view: 'አሳይ',
      rowCount: (n) => `${n} ረድፎች`,
      sortHint: 'ለመደርደር የአምድ ርዕስ ይምረጡ',
      exportCsv: 'CSV አውርድ',
      exportPdf: 'PDF አውርድ',
      groupBy: 'ጉዞዎችን መድብ',
      grouping: { day: 'በቀን', week: 'በሳምንት', month: 'በወር' },
      exportFailed: 'ሪፖርቱን ማውጣት አልተቻለም። እንደገና ይሞክሩ።',
      emptyTitle: (period) => `ለ${period} ምንም መዝገብ የለም`,
      emptyText: 'ሪፖርቶች የሚዘጋጁት ከተቀመጡ የጉዞ መዝገቦች ነው። ሰፋ ያለ ጊዜ ወይም ሌላ ወሰን ይምረጡ።',
      generated: (date, name) => `${date} በ${name} የተዘጋጀ`,
      types: {
        departuresByStation: {
          title: 'ጉዞዎች በመናኸሪያና በጊዜ',
          summary: 'በየመናኸሪያው የጸደቁ፣ ውድቅ የተደረጉና ምልክት የተደረገባቸው ጉዞዎች በቀን፣ በሳምንት ወይም በወር።',
        },
        departuresByRoute: {
          title: 'ጉዞዎች በመስመር',
          summary: 'በየመስመሩ ጠቅላላ ጉዞዎች፣ የተጓጓዙ ተሳፋሪዎችና አማካይ የመቀመጫ አጠቃቀም።',
        },
        unapprovedDepartures: {
          title: 'ያልጸደቁ ጉዞዎች',
          summary: 'ያለ ፈቃድ በመነሳታቸው ምልክት የተደረገባቸው ጉዞዎች ከተሽከርካሪ፣ ሹፌርና መናኸሪያ ጋር።',
        },
        demandAndSupply: {
          title: 'ፍላጎትና አቅርቦት በሰዓት',
          summary: 'በመስመርና በሰዓት የተጠየቁና የቀረቡ መቀመጫዎች፣ እጥረቶችን በማሳየት።',
        },
        approvalTime: {
          title: 'የማጽደቂያ ጊዜ',
          summary: 'በየመናኸሪያው ከመሳፈር እስከ ማጽደቅ ያለው አማካይ ጊዜ።',
        },
        paymentsAndRefunds: {
          title: 'ክፍያዎችና ተመላሾች',
          summary: 'በመስመርና በጊዜ የተሰበሰቡ ታሪፎችና የተመለሱ ክፍያዎች።',
        },
        recordCorrections: {
          title: 'የመዝገብ እርማቶች',
          summary: 'ከጸደቀ በኋላ የተደረጉ እርማቶች፦ ማን፣ መቼና ለምን እንዳደረጋቸው።',
        },
      },
      columns: {
        period: 'ጊዜ',
        station: 'መናኸሪያ',
        region: 'ክልል',
        approved: 'የጸደቁ',
        rejected: 'ውድቅ የተደረጉ',
        flagged: 'ምልክት የተደረገባቸው',
        route: 'መስመር',
        trips: 'ጉዞዎች',
        passengers: 'ተሳፋሪዎች',
        occupancy: 'የመቀመጫ አጠቃቀም (%)',
        trip: 'ጉዞ',
        departed: 'የተነሳበት',
        plate: 'ሰሌዳ',
        driver: 'የሹፌር መታወቂያ',
        hour: 'ሰዓት',
        requested: 'የተጠየቁ መቀመጫዎች',
        offered: 'የቀረቡ መቀመጫዎች',
        difference: 'ልዩነት',
        balance: 'ሚዛን',
        approvals: 'የጸደቁ ብዛት',
        averageMinutes: 'አማካይ ጊዜ (ደቂቃ)',
        collected: 'የተሰበሰበ (ETB)',
        refunded: 'የተመለሰ (ETB)',
        net: 'የተጣራ (ETB)',
        correctedAt: 'የታረመበት',
        correctedBy: 'ያረመው',
        reason: 'ምክንያት',
      },
      balance: { shortage: 'እጥረት', oversupply: 'ትርፍ አቅርቦት', balanced: 'የተመጣጠነ' },
    },
    flagged: {
      title: 'ምልክት የተደረገባቸው ጉዞዎች',
      subtitle: 'ያለ ፈቃድ ውሳኔ ወይም በጎደለ መረጃ የተነሱ ጉዞዎች — በፌዴራል ደረጃ የጉዞ መዝገቦች ለንባብ ብቻ ናቸው',
      kpiFlagged: 'በዚህ ጊዜ ምልክት የተደረገባቸው',
      kpiCorrected: 'የታረሙ',
      kpiAwaiting: 'ግምገማ የሚጠብቁ',
      unitNational: 'ብሔራዊ',
      unitByStation: 'በመናኸሪያ ሥራ አስኪያጅ',
      unitOpen: 'ክፍት',
      tableTitle: 'ምልክት የተደረገባቸው ጉዞዎች',
      tableSubtitle: 'እርማቶችን የሚመዘግበው የመናኸሪያ ሥራ አስኪያጅ ነው፤ የመጀመሪያው ዋጋ ሁልጊዜ ይጠበቃል',
      exportList: 'ዝርዝሩን አውርድ',
      trip: 'ጉዞ',
      plate: 'ሰሌዳ',
      driverNid: 'የሹፌር መታወቂያ',
      departed: 'የተነሳበት',
      passengers: 'ተሳፋሪዎች',
      flagType: 'ምልክት',
      allFlagTypes: 'ሁሉም ምልክቶች',
      finding: 'ግኝት',
      status: 'ሁኔታ',
      allStatuses: 'ሁሉም ሁኔታዎች',
      actions: 'እርምጃዎች',
      inspect: 'መርምር',
      inspectSubtitle: 'ምልክት የተደረገበት ጉዞ · ዝርዝሮቹ ለንባብ ብቻ ናቸው',
      correctionTitle: 'የመናኸሪያ ሥራ አስኪያጅ እርማት',
      reviewsTitle: 'የግምገማ ማስታወሻዎች',
      addReview: 'የግምገማ ማስታወሻ ጨምር',
      note: 'ማስታወሻ (ያስፈልጋል)',
      noteRequired: 'የግምገማ ማስታወሻ ያስገቡ።',
      noteWarning: 'ይህ ማስታወሻ በAudit_Logs ላይ ይመዘገባል፤ ሊስተካከልም ሆነ ሊሰረዝ አይችልም።',
      saveReview: 'ማስታወሻውን አስቀምጥ',
      emptyTitle: 'በዚህ ጊዜ ምልክት የተደረገበት ጉዞ የለም',
      flagTypes: { unapproved: 'ያልጸደቀ ጉዞ', missingData: 'የጎደለ መረጃ' },
      statuses: { Flagged: 'ምልክት የተደረገበት', Corrected: 'የታረመ', FalseAlarm: 'የተሳሳተ ማንቂያ' },
      outcomes: { followUp: 'ክትትል', falseAlarm: 'የተሳሳተ ማንቂያ' },
      outcomeHints: {
        followUp: 'ምልክቱ መናኸሪያው እስኪፈታው ክፍት ይቆያል።',
        falseAlarm: 'ምልክቱ ይነሳል፤ ጉዞውና ይህ ማስታወሻ በመዝገብ ይቆያሉ።',
      },
      viewHistory: 'የዚህን ጉዞ የኦዲት ታሪክ አሳይ',
      emptyText: (period) => `በ${period} ፈቃድ ወይም አስፈላጊ መረጃ የጎደለው ጉዞ የለም።`,
      reviewed: (tripId) => `የግምገማ ማስታወሻ ተቀምጧል — ${tripId}`,
    },
    stations: {
      title: 'ኦፊሴላዊ መናኸሪያዎች',
      subtitle: 'በመላ አገሪቱ በመስመሮች፣ በሪፖርቶችና በመናኸሪያ ሥራ አስኪያጆች የሚጠቀሙባቸው መናኸሪያዎች',
      add: 'መናኸሪያ ጨምር',
      addSubtitle: 'በክልል ውስጥ ኦፊሴላዊ መናኸሪያ ይፈጥራል',
      name: 'መናኸሪያ',
      city: 'ከተማ',
      activeRoutes: 'ንቁ መስመሮች',
      tableTitle: 'የብሔራዊ መናኸሪያዎች ዝርዝር',
      tableSubtitle: 'እያንዳንዱ ለውጥ በAudit_Logs ላይ ይመዘገባል',
      empty: 'እስካሁን የተዘጋጀ መናኸሪያ የለም።',
      nameRequired: 'የመናኸሪያውን ስም ያስገቡ።',
      cityRequired: 'ከተማውን ያስገቡ።',
      nameTaken: 'በዚህ ከተማ በዚህ ስም መናኸሪያ አለ።',
      deactivateText: 'አዲስ መስመሮች ይህን መናኸሪያ መጠቀም አይችሉም። የተመዘገቡ ጉዞዎች አይቀየሩም።',
      deactivateNote: 'መናኸሪያውና የኦዲት ታሪኩ ይጠበቃሉ። በኋላ ሊመለስ ይችላል።',
      counts: (total, active, deactivated) => `${total} መናኸሪያዎች · ${active} ንቁ · ${deactivated} የቦዘኑ`,
      inUse: (name, routes) => `${name} በ${routes} ንቁ መስመር ጥቅም ላይ ነው። መጀመሪያ በኦፊሴላዊ ታሪፎች ገጽ ላይ መስመሩን ያቦዝኑ።`,
      saved: {
        CREATE: (name) => `መናኸሪያ ተጨምሯል — ${name}`,
        DEACTIVATE: (name) => `መናኸሪያ ቦዝኗል — ${name}`,
        RESTORE: (name) => `መናኸሪያ ተመልሷል — ${name}`,
      },
    },
    audit: {
      title: 'የማይለወጥ የኦዲት መዝገብ',
      subtitle: 'መጨመር ብቻ ይቻላል — ገንቢውን ጨምሮ ማንም ሚና መዝገብ ማስተካከልም ሆነ መሰረዝ አይችልም',
      banner: 'በAudit_Logs ላይ UPDATE እና DELETE ለሰባቱም ሚናዎች ተከልክለዋል።',
      tableTitle: 'የኦዲት ዝርዝር',
      tableSubtitle: 'በአካል፣ በፈጻሚ፣ በመንገድ፣ በመዝገብ ወይም በቀን አጣራ',
      timestamp: 'ሰዓት (UTC)',
      actor: 'ፈጻሚ',
      action: 'ድርጊት',
      entity: 'አካል',
      change: 'የቀድሞ → አዲስ',
      channel: 'መንገድ',
      recordId: 'የመዝገብ መለያ',
      recordPlaceholder: 'የጉዞ ወይም የመዝገብ መለያ',
      oldValue: 'የቀድሞ ዋጋ',
      newValue: 'አዲስ ዋጋ',
      reason: 'ምክንያት',
      allActors: 'ሁሉም ፈጻሚዎች',
      allEntities: 'ሁሉም አካላት',
      allChannels: 'ሁሉም መንገዶች',
      appendOnly: 'መጨመር ብቻ · UPDATE / DELETE ተከልክሏል',
      exportLog: 'መዝገቡን አውርድ',
      showMore: 'ተጨማሪ አሳይ',
      emptyTitle: 'ከእነዚህ ማጣሪያዎች ጋር የሚዛመድ የኦዲት መዝገብ የለም',
      showing: (shown, total) => `ከ${total} መዝገቦች ${shown} ታይተዋል`,
      emptyText: (period) => `በ${period} ለእነዚህ ማጣሪያዎች የተመዘገበ ነገር የለም።`,
    },
    status: {
      Announced: 'ታውጇል',
      Boarding: 'በመሳፈር ላይ',
      Approved: 'ጸድቋል',
      Departed: 'ተነስቷል',
      Arrived: 'ደርሷል',
      Delayed: 'ዘግይቷል',
      Rejected: 'ውድቅ ተደርጓል',
      Cancelled: 'ተሰርዟል',
      Flagged: 'ምልክት ተደርጎበታል',
      Locked: 'ተቆልፏል',
    },
  },
  AO: {
    roleLabel: 'Hogganaa Federaalaa',
    signOut: "Ba'i",
    languageSwitcher: 'Afaan',
    primaryNavigation: 'Baafata ijoo',
    sections: {
      national: 'Biyyaalessaa',
      governance: 'Bulchiinsa',
      reports: 'Gabaasota',
      compliance: 'Hordoffii Seeraa',
      audit: 'Odiitii',
    },
    nav: {
      dashboard: 'Daashboordii',
      regionalManagers: 'Hoggantoota Naannoo',
      stations: 'Buufatoota',
      fares: 'Taarifa Idilee',
      reports: 'Gabaasota Ministeeraa',
      flagged: 'Imala Mallatteeffaman',
      audit: 'Galmee Odiitii',
    },
    common: {
      loading: "Fe'amaa jira…",
      loadFailed: "Fuula kana fe'uun hin danda'amne.",
      retry: "Irra deebi'ii yaali",
      cancel: 'Dhiisi',
      close: 'Cufi',
      saving: "Olkaa'amaa jira…",
      saveFailed: "Jijjiirama olkaa'uun hin danda'amne. Irra deebi'aa yaalaa.",
    },
    login: {
      portal: 'Poortaalii Hogganaa Federaalaa',
      taglineLine1: 'Sirna Qindeessa Geejjiba Magaalota Gidduu',
      taglineLine2: "fi Bulchiinsa Ka'umsaa",
      ministry: 'Ministeera Loojistiksii',
      heading: 'Seeni',
      subtitle: 'Seensa Hogganaa Federaalaa — sadarkaa biyyaalessaa',
      email: 'Imeelii',
      password: 'Jecha darbii',
      showPassword: 'Jecha darbii agarsiisi',
      hidePassword: 'Jecha darbii dhoksi',
      submit: 'Seeni',
      submitting: 'Seenaa jira…',
      provisioned: "Herregni kan uumamu gahee Developer'iin.",
      noSelfRegistration: "Of galmeessuun hin danda'amu.",
      emailRequired: 'Teessoo imeelii keessan galchaa.',
      emailInvalid: 'Teessoo imeelii sirrii galchaa, fakkeenyaaf name@mol.gov.et.',
      passwordRequired: 'Jecha darbii keessan galchaa.',
      invalidCredentials: (n) =>
        `Odeeffannoon dogoggora. Daqiiqaa 15f cufamuu dura yaaliin ${n} hafe.`,
      lockedOut: (m) =>
        `Yaalii milkaa'uu dhabe baay'een herregni cufameera. Daqiiqaa ${m} booda irra deebi'aa yaalaa.`,
      unavailable: "Amma seenuun hin danda'amu. Irra deebi'aa yaalaa.",
    },
    overview: {
      title: 'Ilaalcha Biyyaalessaa',
      allRegions: 'Naannolee hunda',
      today: "Har'a",
      approvedDepartures: "Ka'umsa mirkanaa'e",
      flaggedDepartures: "Ka'umsa mallatteeffame",
      faresCollected: 'Taarifa sassaabame',
      activeRoutes: 'Daandiiwwan hojii irra jiran',
      unitToday: "har'a",
      unitNational: 'biyyaalessaa',
      activityTitle: 'Sochii biyyaalessaa dhihoo',
      activitySubtitle: 'Odeeffannoo kallattii naannolee hunda irraa',
      trip: 'Imala',
      route: 'Daandii',
      station: 'Buufata',
      plate: 'Gabatee',
      departed: "Sa'aatii ka'umsaa",
      status: 'Haala',
      empty: "Har'a ka'umsi galmaa'e hin jiru.",
    },
    managers: {
      title: 'Herregoota Hoggantoota Naannoo',
      subtitle: 'Hogganaan Federaalaa sadarkaa tokko gadi qofa galmeessa, hojii irraas dhaaba — Hogganaa Buufataa gonkumaa miti',
      counts: (total, active, deactivated) => `Herrega ${total} · ${active} hojii irra · ${deactivated} dhaabbate`,
      register: 'Hogganaa naannoo galmeessi',
      tableTitle: 'Herregoota sadarkaa tokko gadii',
      tableSubtitle: 'Galmeen fi dhaabuun hundi Audit_Logs keessatti barreeffama',
      name: 'Hogganaa Naannoo',
      region: 'Naannoo / Bulchiinsa Magaalaa',
      phone: 'Bilbila',
      status: 'Haala',
      actions: 'Tarkaanfiiwwan',
      active: 'Hojii irra',
      deactivated: 'Dhaabbate',
      deactivate: 'Dhaabi',
      restore: 'Deebisi',
      empty: "Hanga ammaatti Hogganaan Naannoo galmaa'e hin jiru.",
      awaitingTitle: 'Naannolee Hogganaa Naannoo eeggatan',
      awaitingSubtitle: 'Naannolee kanaaf herregni hin jiru — gabaasni biyyaalessaa isaan hin dabalatu',
      awaitingNone: 'Naannoon hundi herrega Hogganaa Naannoo qaba.',
      registerTitle: 'Hogganaa Naannoo Galmeessi',
      registerSubtitle: 'Herrega sadarkaa tokko gadii uuma',
      fullName: 'Maqaa guutuu',
      phoneLabel: 'Bilbila (E.164)',
      email: 'Imeelii',
      chooseRegion: 'Naannoo filadhaa',
      preferredLanguage: 'Afaan filatamaa',
      passwordHint: "Jechi darbii asitti hin kaa'amu — afeeramaan yeroo jalqabaaf seenu uumata.",
      nameRequired: 'Maqaa guutuu galchaa.',
      phoneInvalid: 'Lakkoofsa bilbilaa Itoophiyaa galchaa, fakkeenyaaf +251914338756.',
      phoneTaken: "Fayyadamaan bilbila kana qabu jira. Bilbilli fayyadamaa hundaaf adda ta'uu qaba.",
      emailInvalid: 'Teessoo imeelii sirrii galchaa, fakkeenyaaf name@mol.gov.et.',
      emailTaken: "Fayyadamaan imeelii kana qabu jira. Imeeliin fayyadamaa hundaaf adda ta'uu qaba.",
      regionRequired: 'Naannoo filadhaa.',
      regionTaken: (region) => `${region} Hogganaa Naannoo hojii irra jiru qaba.`,
      deactivateTitle: (name) => `${name} hojii irraa dhaabamuu?`,
      roleAndRegion: (region) => `Hogganaa Naannoo · ${region}`,
      deactivateText: (region) =>
        `Hanga bakka bu'aan galmaa'utti ${region} Hogganaa Naannoo hojii irra jiru hin qabaatu. Hoggantoonni Buufataa naannichaa herrega isaanii qabatanii hojii itti fufu.`,
      deactivateNote: "Herregni fi seenaan odiitii isaa ni eegama. Herregni booda deebi'uu danda'a.",
      registered: (name, region) => `Hogganaan Naannoo galmaa'eera — ${name}, ${region}`,
      deactivatedNotice: (name, region) => `Hogganaan Naannoo dhaabbateera — ${name}, ${region}`,
      restoredNotice: (name, region) => `Hogganaan Naannoo deebi'eera — ${name}, ${region}`,
    },
    fares: {
      title: 'Taarifa Idilee',
      subtitle: "Taarifa kan murteessu Hogganaa Federaalaa qofa — gaheen biraa jijjiiruu hin danda'u",
      banner: 'Jijjiiramni taarifaa yookaan dhaabbii hundi gatii duraanii eegee galmee UPDATE Audit_Logs keessatti barreessa.',
      tableTitle: 'Gulaaltuu taarifa idilee',
      tableSubtitle: 'Taarifa daandii ETBn — gahee biroo hundaaf dubbisuu qofa',
      route: 'Daandii',
      stops: 'Dhaabbii',
      officialFare: 'Taarifa idilee',
      lastChanged: 'Yeroo dhumaa jijjiirame',
      changedBy: 'Kan jijjiire',
      actions: 'Tarkaanfiiwwan',
      edit: 'Gulaali',
      empty: 'Hanga ammaatti daandiin idilee hin qophoofne.',
      editTitle: 'Taarifa idilee fi dhaabbii gulaali',
      stopCount: (stops) => `Dhaabbii ${stops}`,
      currentFare: 'Taarifa ammaa',
      newFare: 'Taarifa haaraa (ETB)',
      currentStops: 'Dhaabbii ammaa',
      newStops: "Baay'ina dhaabbii haaraa",
      reason: 'Sababa jijjiiramaa (dirqama)',
      warningIntro: "Jijjiiramni kun Audit_Logs keessatti akkanatti galmaa'a:",
      warningEntry: (change) => `${change} — gulaaluunis haquunis hin danda'amu.`,
      save: "Jijjiirama olkaa'i",
      fareInvalid: 'Taarifa 0 ETB ol, desimaalii lama hin caalle galchaa, fakkeenyaaf 465.00.',
      fareTooHigh: (max) => `Taarifa ${max} yookaan isaa gadi galchaa.`,
      stopsInvalid: (max) => `Lakkoofsa guutuu dhaabbii 0 hanga ${max} galchaa.`,
      nothingChanged: "Olkaa'uu dura taarifa yookaan baay'ina dhaabbii jijjiiraa.",
      reasonRequired: 'Sababa jijjiirama kanaa galchaa.',
      saved: {
        CREATE: (name) => `Daandiin idilee dabalameera — ${name}`,
        UPDATE: (name) => `Daandiin idilee jijjiirameera — ${name}`,
        DEACTIVATE: (name) => `Daandiin idilee dhaabbateera — ${name}`,
        RESTORE: (name) => `Daandiin idilee deebi'eera — ${name}`,
      },
      addRoute: 'Daandii dabali',
      addRouteSubtitle: 'Daandii idilee taarifa isaa waliin uuma',
      origin: 'Buufata irraa',
      destination: 'Gara buufataa',
      chooseStation: 'Buufata filadhaa',
      fareLabel: 'Taarifa idilee (ETB)',
      stopsLabel: "Baay'ina dhaabbii",
      stationRequired: 'Buufata filadhaa.',
      sameStation: "Buufata ka'umsaa irraa adda ta'e filadhaa.",
      routeTaken: 'Daandiin buufatoota kana gidduu jira.',
      stationInactive: "Buufatoonni lamaan hojii irra hanga jiranitti daandiin kun deebi'uu hin danda'u.",
      deactivateText: "Imaltoonni qabachuu, konkolaachiftoonni immoo imala beeksisuu hin danda'an. Imalli galmaa'e hin jijjiiramu.",
      deactivateNote: "Daandiin fi seenaan odiitii isaa ni eegama. Booda deebi'uu danda'a.",
    },
    filters: {
      label: 'Calaltuuwwan',
      route: 'Daandii',
      allRoutes: 'Daandiiwwan hunda',
      period: 'Yeroo',
      region: 'Naannoo',
      station: 'Buufata',
      allRegions: 'Naannolee hunda',
      allStations: 'Buufatoota hunda',
      noMatch: 'Galmeen calaltuu filatameen walsimu hin jiru.',
      periodTitle: 'Yeroo filadhaa',
      periodSubtitle: 'Imalli guyyoota kana keessa taasifame ni dabalama',
      from: 'Irraa',
      to: 'Hanga',
      apply: 'Yeroo kana fayyadami',
      dateRequired: 'Guyyaa filadhaa.',
      endBeforeStart: "Guyyaan dhumaa guyyaa jalqabaa dura ta'uu hin danda'u.",
    },
    reports: {
      title: 'Gabaasota Ministeeraa',
      subtitle: 'Gabaasota Ministeeraa torba · yeroo filatameen kan daangeffame · gara CSV yookaan PDFtti baasi',
      scope: 'Daangaa',
      national: 'Biyyaalessaa',
      exportNote: 'Gabaasa hundaaf CSV · PDF',
      reportNumber: (n) => `Gabaasa ${n}`,
      view: 'Ilaali',
      rowCount: (n) => `Tarree ${n}`,
      sortHint: 'Tartiibsuuf mata duree filadhaa',
      exportCsv: 'CSV baasi',
      exportPdf: 'PDF baasi',
      groupBy: 'Imaltoota gareen qoodi',
      grouping: { day: 'Guyyaan', week: 'Torbaniin', month: "Ji'aan" },
      exportFailed: "Gabaasa baasuun hin danda'amne. Irra deebi'aa yaalaa.",
      emptyTitle: (period) => `${period}f galmeen hin jiru`,
      emptyText: "Gabaasonni galmee imalaa kuufame irraa qophaa'u. Yeroo bal'aa yookaan daangaa biraa filadhaa.",
      generated: (date, name) => `${date} ${name}n kan qophaa'e`,
      types: {
        departuresByStation: {
          title: 'Imala buufataa fi yeroon',
          summary: "Imala mirkanaa'e, didamee fi mallattaa'e buufata tokkoon tokkoof guyyaan, torbaniin yookaan ji'aan.",
        },
        departuresByRoute: {
          title: 'Imala daandiin',
          summary: 'Waliigala imalaa, imaltoota geejjibamanii fi giddugaleessa teessoo qabamee daandii hundaaf.',
        },
        unapprovedDepartures: {
          title: 'Imala hin mirkanoofne',
          summary: "Imala hayyama malee ka'uun mallattaa'e, konkolaataa, konkolaachisaa fi buufata waliin.",
        },
        demandAndSupply: {
          title: "Fedhii fi dhiyeessii sa'aatiin",
          summary: "Teessoo gaafatamee fi dhiyaate daandii fi sa'aatiin, hanqina agarsiisuun.",
        },
        approvalTime: {
          title: 'Yeroo mirkaneessaa',
          summary: 'Giddugaleessa yeroo yaabbii irraa hanga mirkaneessaatti buufata hundaaf.',
        },
        paymentsAndRefunds: {
          title: 'Kaffaltii fi deebii maallaqaa',
          summary: "Taarifa walitti qabamee fi maallaqa deebi'e daandii fi yeroon.",
        },
        recordCorrections: {
          title: 'Sirreeffama galmee',
          summary: "Sirreeffama mirkaneessaa booda godhame: eenyu, yoom, maaliif akka ta'e.",
        },
      },
      columns: {
        period: 'Yeroo',
        station: 'Buufata',
        region: 'Naannoo',
        approved: "Mirkanaa'e",
        rejected: 'Didame',
        flagged: "Mallattaa'e",
        route: 'Daandii',
        trips: 'Imala',
        passengers: 'Imaltoota',
        occupancy: 'Teessoo qabame (%)',
        trip: 'Lakk. imalaa',
        departed: "Yeroo ka'umsaa",
        plate: 'Gabatee',
        driver: 'NID konkolaachisaa',
        hour: "Sa'aatii",
        requested: 'Teessoo gaafatame',
        offered: 'Teessoo dhiyaate',
        difference: 'Garaagarummaa',
        balance: 'Madaala',
        approvals: "Baay'ina mirkanaa'e",
        averageMinutes: 'Giddugaleessa yeroo (daqiiqaa)',
        collected: 'Walitti qabame (ETB)',
        refunded: "Deebi'e (ETB)",
        net: 'Hafe (ETB)',
        correctedAt: 'Yeroo sirreeffame',
        correctedBy: 'Kan sirreesse',
        reason: 'Sababa',
      },
      balance: { shortage: 'Hanqina', oversupply: 'Dhiyeessii caalaa', balanced: 'Wal madaalaa' },
    },
    flagged: {
      title: 'Imala Mallatteeffaman',
      subtitle: "Imala murtoo hayyamaa malee yookaan odeeffannoo hir'uun ka'an — sadarkaa federaalaatti galmeen imalaa dubbisuuf qofa",
      kpiFlagged: 'Yeroo kana kan mallatteeffaman',
      kpiCorrected: 'Kan sirreeffaman',
      kpiAwaiting: 'Gamaaggama kan eeggatan',
      unitNational: 'biyyaalessa',
      unitByStation: 'hogganaa buufataan',
      unitOpen: 'banaa',
      tableTitle: 'Imala mallatteeffaman',
      tableSubtitle: 'Sirreeffama kan galmeessu Hogganaa Buufataa ti; gatiin jalqabaa yeroo hunda ni eegama',
      exportList: 'Tarree baasi',
      trip: 'Imala',
      plate: 'Gabatee',
      driverNid: 'NID konkolaachisaa',
      departed: "Yeroo ka'umsaa",
      passengers: 'Imaltoota',
      flagType: 'Mallattoo',
      allFlagTypes: 'Mallattoolee hunda',
      finding: 'Argannoo',
      status: 'Haala',
      allStatuses: 'Haala hunda',
      actions: 'Tarkaanfiiwwan',
      inspect: "Sakatta'i",
      inspectSubtitle: "Imala mallatteeffame · bal'inni isaa dubbisuuf qofa",
      correctionTitle: 'Sirreeffama Hogganaa Buufataa',
      reviewsTitle: 'Yaadannoo gamaaggamaa',
      addReview: 'Yaadannoo gamaaggamaa dabali',
      note: 'Yaadannoo (dirqama)',
      noteRequired: 'Yaadannoo gamaaggamaa galchaa.',
      noteWarning: "Yaadannoon kun Audit_Logs keessatti galmaa'a; gulaaluunis haquunis hin danda'amu.",
      saveReview: "Yaadannoo olkaa'i",
      emptyTitle: 'Yeroo kana keessa imalli mallatteeffame hin jiru',
      flagTypes: { unapproved: 'Imala hin mirkanoofne', missingData: "Odeeffannoo hir'ate" },
      statuses: { Flagged: 'Mallatteeffame', Corrected: 'Sirreeffame', FalseAlarm: 'Akeekkachiisa sobaa' },
      outcomes: { followUp: 'Hordoffii', falseAlarm: 'Akeekkachiisa sobaa' },
      outcomeHints: {
        followUp: "Mallattoon hanga buufatni furutti banaa ta'ee tura.",
        falseAlarm: "Mallattoon ni ka'a; imallii fi yaadannoon kun galmee keessa turu.",
      },
      viewHistory: 'Seenaa odiitii imala kanaa ilaali',
      emptyText: (period) => `${period} keessatti imalli hayyama yookaan odeeffannoo barbaachisu hir'ate hin jiru.`,
      reviewed: (tripId) => `Yaadannoon gamaaggamaa olkaa'ameera — ${tripId}`,
    },
    stations: {
      title: 'Buufatoota Idilee',
      subtitle: 'Buufatoota daandiin, gabaasni fi Hoggantoonni Buufataa biyya guutuutti fayyadaman',
      add: 'Buufata dabali',
      addSubtitle: 'Naannoo keessatti buufata idilee uuma',
      name: 'Buufata',
      city: 'Magaalaa',
      activeRoutes: 'Daandii hojii irra',
      tableTitle: 'Tarree buufatoota biyyaalessaa',
      tableSubtitle: 'Jijjiiramni hundi Audit_Logs keessatti barreeffama',
      empty: 'Hanga ammaatti buufanni hin qophoofne.',
      nameRequired: 'Maqaa buufataa galchaa.',
      cityRequired: 'Magaalaa galchaa.',
      nameTaken: 'Magaalaan kun buufata maqaa kanaa qaba.',
      deactivateText: "Daandiin haaraan buufata kana fayyadamuu hin danda'u. Imalli galmaa'e hin jijjiiramu.",
      deactivateNote: "Buufanni fi seenaan odiitii isaa ni eegama. Booda deebi'uu danda'a.",
      counts: (total, active, deactivated) => `Buufata ${total} · ${active} hojii irra · ${deactivated} dhaabbate`,
      inUse: (name, routes) => `${name} daandii hojii irra jiru ${routes}n fayyadama. Dura fuula Taarifa Idilee irratti daandii dhaabaa.`,
      saved: {
        CREATE: (name) => `Buufanni dabalameera — ${name}`,
        DEACTIVATE: (name) => `Buufanni dhaabbateera — ${name}`,
        RESTORE: (name) => `Buufanni deebi'eera — ${name}`,
      },
    },
    audit: {
      title: 'Galmee Odiitii Hin Jijjiiramne',
      subtitle: "Dabaluu qofa — gaheen kamiyyuu, Developer dabalatee, galmee gulaaluu yookaan haquu hin danda'u",
      banner: 'Audit_Logs irratti UPDATE fi DELETE gahee torban hundaaf dhorkameera.',
      tableTitle: 'Tarree odiitii',
      tableSubtitle: 'Qaama, raawwataa, karaa, galmee yookaan guyyaan cali',
      timestamp: 'Yeroo (UTC)',
      actor: 'Raawwataa',
      action: 'Tarkaanfii',
      entity: 'Qaama',
      change: 'Duraan → Haaraa',
      channel: 'Karaa',
      recordId: 'Lakk. galmee',
      recordPlaceholder: 'Lakk. imalaa yookaan galmee',
      oldValue: 'Gatii duraanii',
      newValue: 'Gatii haaraa',
      reason: 'Sababa',
      allActors: 'Raawwattoota hunda',
      allEntities: 'Qaamolee hunda',
      allChannels: 'Karaalee hunda',
      appendOnly: 'Dabaluu qofa · UPDATE / DELETE dhorkaa',
      exportLog: 'Galmee baasi',
      showMore: 'Dabalata agarsiisi',
      emptyTitle: 'Galmeen odiitii calaltuu kanaan walsimu hin jiru',
      showing: (shown, total) => `Galmee ${total} keessaa ${shown} agarsiifameera`,
      emptyText: (period) => `${period} keessatti calaltuu kanaaf wanti galmaa'e hin jiru.`,
    },
    status: {
      Announced: 'Beeksifame',
      Boarding: 'Yaabbachaa jira',
      Approved: "Mirkanaa'e",
      Departed: "Ka'eera",
      Arrived: "Ga'eera",
      Delayed: 'Barfateera',
      Rejected: 'Didame',
      Cancelled: 'Haqame',
      Flagged: 'Mallatteeffame',
      Locked: 'Cufame',
    },
  },
};
