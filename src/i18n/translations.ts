import type { ActivityStatus, Language } from '../types';

export type SectionKey = 'national' | 'governance' | 'reports' | 'compliance' | 'audit';

export interface Translations {
  roleLabel: string;
  signOut: string;
  languageSwitcher: string;
  primaryNavigation: string;
  sections: Record<SectionKey, string>;
  nav: {
    dashboard: string;
    regionalManagers: string;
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
    updated: (route: string) => string;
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
      updated: (route) => `Official route updated — ${route}`,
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
      updated: (route) => `ኦፊሴላዊ መስመር ተቀይሯል — ${route}`,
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
      updated: (route) => `Daandiin idilee jijjiirameera — ${route}`,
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
