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
