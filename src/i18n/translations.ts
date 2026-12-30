import type { ReportColumn, ReportType } from '../utils/reportTable';
import type { Language } from '../types';

export type SectionKey = 'national' | 'governance' | 'reports';

export interface Translations {
  roleLabel: string;
  signOut: string;
  languageSwitcher: string;
  primaryNavigation: string;
  sections: Record<SectionKey, string>;
  nav: {
    dashboard: string;
    regionalManagers: string;
    reports: string;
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
    invalidCredentials: string;
    accountDisabled: string;
    tooManyRequests: string;
    sessionEnded: string;
    lockedOut: (minutes: number) => string;
    unavailable: string;
  };
  overview: {
    title: string;
    allRegions: string;
    today: string;
    departures: string;
    departuresHint: (interRegional: number) => string;
    seatsSold: string;
    seatsSoldHint: (percent: number) => string;
    revenue: string;
    revenueHint: string;
    activeManagers: string;
    activeManagersHint: (suspended: number) => string;
    regionsTitle: string;
    corridorsTitle: string;
    corridorsSubtitle: string;
    viewReports: string;
    viewManagers: string;
    regionsEmpty: string;
    corridorsEmpty: string;
  };
  managers: {
    title: string;
    subtitle: string;
    counts: (total: number, active: number, suspended: number) => string;
    register: string;
    tableTitle: string;
    name: string;
    region: string;
    phone: string;
    email: string;
    status: string;
    actions: string;
    active: string;
    suspended: string;
    suspend: string;
    activate: string;
    empty: string;
    awaitingTitle: string;
    awaitingSubtitle: string;
    awaitingNone: string;
    registerTitle: string;
    registerSubtitle: string;
    fullName: string;
    phoneLabel: string;
    chooseRegion: string;
    preferredLanguage: string;
    passwordHint: string;
    nameRequired: string;
    phoneInvalid: string;
    phoneTaken: string;
    emailInvalid: string;
    emailTaken: string;
    regionRequired: string;
    suspendTitle: (name: string) => string;
    roleAndRegion: (region: string) => string;
    suspendText: string;
    reason: string;
    reasonRequired: string;
    registered: (name: string, region: string) => string;
    temporaryPassword: string;
    temporaryPasswordHint: string;
    suspendedNotice: (name: string, region: string) => string;
    activatedNotice: (name: string, region: string) => string;
  };
  reports: {
    title: string;
    subtitle: string;
    exportCsv: string;
    exportPdf: string;
    type: string;
    from: string;
    to: string;
    region: string;
    allRegions: string;
    dateRequired: string;
    endBeforeStart: string;
    futureDate: string;
    periodTooLong: string;
    empty: string;
    total: string;
    updating: string;
    generated: (date: string, name: string) => string;
    chartTitle: (measure: string) => string;
    chartSubtitle: string;
    types: Record<ReportType, string>;
    columns: Record<ReportColumn, string>;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  EN: {
    roleLabel: 'Federal Manager',
    signOut: 'Sign out',
    languageSwitcher: 'Language',
    primaryNavigation: 'Primary navigation',
    sections: { national: 'National', governance: 'Governance', reports: 'Reports' },
    nav: { dashboard: 'Dashboard', regionalManagers: 'Regional Managers', reports: 'Reports' },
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
      invalidCredentials: 'Wrong email or password. Five wrong passwords in a row lock the account for 15 minutes.',
      accountDisabled: 'This account is disabled. Contact the Developer role.',
      tooManyRequests: 'Too many sign-in attempts. Wait a few minutes and try again.',
      sessionEnded: 'Your session has ended. Sign in again.',
      lockedOut: (m) =>
        `Account locked after too many failed attempts. Try again in ${m} ${m === 1 ? 'minute' : 'minutes'}.`,
      unavailable: 'Sign-in is unavailable right now. Try again.',
    },
    overview: {
      title: 'National Overview',
      allRegions: 'All regions',
      today: 'Today',
      departures: 'Departures today',
      departuresHint: (n) => `${n} to another region`,
      seatsSold: 'Seats sold',
      seatsSoldHint: (p) => `${p}% of seats offered`,
      revenue: 'Revenue today',
      revenueHint: 'Fares paid for today’s departures',
      activeManagers: 'Active Regional Managers',
      activeManagersHint: (n) => (n === 0 ? 'None suspended' : `${n} suspended`),
      regionsTitle: 'Regions today',
      corridorsTitle: 'Busiest inter-regional routes',
      corridorsSubtitle: 'Trips from one region to another in the last 7 days',
      viewReports: 'View reports',
      viewManagers: 'Manage',
      regionsEmpty: 'No regions have been set up yet.',
      corridorsEmpty: 'No inter-regional trips in the last 7 days.',
    },
    managers: {
      title: 'Regional Managers',
      subtitle: 'Register, suspend and activate the people who manage each region',
      counts: (total, active, suspended) =>
        `${total} ${total === 1 ? 'account' : 'accounts'} · ${active} active · ${suspended} suspended`,
      register: 'Register regional manager',
      tableTitle: 'Accounts',
      name: 'Name',
      region: 'Region',
      phone: 'Phone',
      email: 'Email',
      status: 'Status',
      actions: 'Actions',
      active: 'Active',
      suspended: 'Suspended',
      suspend: 'Suspend',
      activate: 'Activate',
      empty: 'No Regional Managers have been registered yet.',
      awaitingTitle: 'Regions without an active Regional Manager',
      awaitingSubtitle: 'Nobody can manage the stations in these regions until one is registered or activated.',
      awaitingNone: 'Every region has an active Regional Manager.',
      registerTitle: 'Register Regional Manager',
      registerSubtitle: 'A region can have more than one Regional Manager',
      fullName: 'Full name',
      phoneLabel: 'Phone',
      chooseRegion: 'Choose a region',
      preferredLanguage: 'Preferred language',
      passwordHint: 'A temporary password is created for you to pass on.',
      nameRequired: 'Enter the full name.',
      phoneInvalid: 'Enter an Ethiopian mobile number, such as +251914338756.',
      phoneTaken: 'Another Regional Manager already uses this phone number.',
      emailInvalid: 'Enter a valid email address, such as name@mol.gov.et.',
      emailTaken: 'Another Regional Manager already uses this email.',
      regionRequired: 'Choose a region.',
      suspendTitle: (name) => `Suspend ${name}?`,
      roleAndRegion: (region) => `Regional Manager · ${region}`,
      suspendText: 'They are signed out and can’t sign in until you activate the account again. Other managers in the region are not affected.',
      reason: 'Reason',
      reasonRequired: 'Enter a reason.',
      registered: (name, region) => `${name} is registered as a Regional Manager for ${region}.`,
      temporaryPassword: 'Temporary password',
      temporaryPasswordHint: 'Give it to them privately. It is shown only once.',
      suspendedNotice: (name, region) => `${name} (${region}) is suspended.`,
      activatedNotice: (name, region) => `${name} (${region}) is active again.`,
    },
    reports: {
      title: 'Reports',
      subtitle: 'Figures by region. An inter-regional trip counts under the region it leaves.',
      exportCsv: 'Export CSV',
      exportPdf: 'Export PDF',
      type: 'Report type',
      from: 'From',
      to: 'To',
      region: 'Region',
      allRegions: 'All regions',
      dateRequired: 'Choose both dates.',
      endBeforeStart: 'The end date must be on or after the start date.',
      futureDate: 'The dates can’t be in the future.',
      periodTooLong: 'Choose a period of one year or less.',
      empty: 'No records match the selected filters.',
      total: 'Total',
      updating: 'Updating…',
      generated: (date, name) => `Generated ${date} by ${name}`,
      chartTitle: (measure) => `${measure} by day`,
      chartSubtitle: 'For the selected dates and region',
      types: {
        departures: 'Departures',
        seatUse: 'Seat use',
        revenue: 'Revenue',
        refunds: 'Refunds',
        interRegional: 'Inter-regional trips',
        managerActivity: 'Regional Manager activity',
      },
      columns: {
        region: 'Region',
        from: 'From region',
        to: 'To region',
        departures: 'Departures',
        withinRegion: 'Within region',
        interRegional: 'To another region',
        seatsOffered: 'Seats offered',
        seatsSold: 'Seats sold',
        occupancy: 'Seats filled (%)',
        revenueEtb: 'Revenue (ETB)',
        refunds: 'Refunds',
        refundedEtb: 'Refunded (ETB)',
        activeManagers: 'Active managers',
        manager: 'Regional Manager',
        status: 'Status',
        assigned: 'Station Managers assigned',
        removed: 'Station Managers removed',
        lastAction: 'Last action',
      },
    },
  },
  AM: {
    roleLabel: 'የፌዴራል ሥራ አስኪያጅ',
    signOut: 'ውጣ',
    languageSwitcher: 'ቋንቋ',
    primaryNavigation: 'ዋና ማውጫ',
    sections: { national: 'ብሔራዊ', governance: 'አስተዳደር', reports: 'ሪፖርቶች' },
    nav: { dashboard: 'ዳሽቦርድ', regionalManagers: 'የክልል ሥራ አስኪያጆች', reports: 'ሪፖርቶች' },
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
      invalidCredentials: 'ኢሜይል ወይም የይለፍ ቃል የተሳሳተ ነው። በተከታታይ አምስት ጊዜ ከተሳሳቱ መለያው ለ15 ደቂቃ ይቆለፋል።',
      accountDisabled: 'ይህ መለያ ተሰናክሏል። የDeveloper ሚናን ያነጋግሩ።',
      tooManyRequests: 'በጣም ብዙ የመግቢያ ሙከራዎች ተደርገዋል። ጥቂት ደቂቃዎች ጠብቀው እንደገና ይሞክሩ።',
      sessionEnded: 'የመግቢያ ጊዜዎ አብቅቷል። እንደገና ይግቡ።',
      lockedOut: (m) => `ከብዙ ያልተሳኩ ሙከራዎች በኋላ መለያው ተቆልፏል። ከ${m} ደቂቃ በኋላ እንደገና ይሞክሩ።`,
      unavailable: 'አሁን መግባት አይቻልም። እንደገና ይሞክሩ።',
    },
    overview: {
      title: 'ብሔራዊ አጠቃላይ እይታ',
      allRegions: 'ሁሉም ክልሎች',
      today: 'ዛሬ',
      departures: 'የዛሬ መነሻዎች',
      departuresHint: (n) => `${n} ወደ ሌላ ክልል`,
      seatsSold: 'የተሸጡ መቀመጫዎች',
      seatsSoldHint: (p) => `ከቀረቡት መቀመጫዎች ${p}%`,
      revenue: 'የዛሬ ገቢ',
      revenueHint: 'ለዛሬ ጉዞዎች የተከፈለ ታሪፍ',
      activeManagers: 'ንቁ የክልል ሥራ አስኪያጆች',
      activeManagersHint: (n) => (n === 0 ? 'የታገደ የለም' : `${n} የታገዱ`),
      regionsTitle: 'ክልሎች ዛሬ',
      corridorsTitle: 'ብዙ ጉዞ ያላቸው የክልል አቋራጭ መስመሮች',
      corridorsSubtitle: 'ባለፉት 7 ቀናት ከአንድ ክልል ወደ ሌላ የተደረጉ ጉዞዎች',
      viewReports: 'ሪፖርቶችን አሳይ',
      viewManagers: 'አስተዳድር',
      regionsEmpty: 'እስካሁን የተመዘገበ ክልል የለም።',
      corridorsEmpty: 'ባለፉት 7 ቀናት የክልል አቋራጭ ጉዞ የለም።',
    },
    managers: {
      title: 'የክልል ሥራ አስኪያጆች',
      subtitle: 'እያንዳንዱን ክልል የሚያስተዳድሩ ሰዎችን ይመዝግቡ፣ ያግዱ እና ያንቁ',
      counts: (total, active, suspended) => `${total} መለያዎች · ${active} ንቁ · ${suspended} የታገዱ`,
      register: 'የክልል ሥራ አስኪያጅ መዝግብ',
      tableTitle: 'መለያዎች',
      name: 'ስም',
      region: 'ክልል',
      phone: 'ስልክ',
      email: 'ኢሜይል',
      status: 'ሁኔታ',
      actions: 'እርምጃዎች',
      active: 'ንቁ',
      suspended: 'የታገደ',
      suspend: 'አግድ',
      activate: 'አንቃ',
      empty: 'እስካሁን የተመዘገበ የክልል ሥራ አስኪያጅ የለም።',
      awaitingTitle: 'ንቁ የክልል ሥራ አስኪያጅ የሌላቸው ክልሎች',
      awaitingSubtitle: 'ሥራ አስኪያጅ እስኪመዘገብ ወይም እስኪነቃ ድረስ በእነዚህ ክልሎች ያሉ መናኸሪያዎችን የሚያስተዳድር የለም።',
      awaitingNone: 'ሁሉም ክልሎች ንቁ የክልል ሥራ አስኪያጅ አላቸው።',
      registerTitle: 'የክልል ሥራ አስኪያጅ መዝግብ',
      registerSubtitle: 'አንድ ክልል ከአንድ በላይ ሥራ አስኪያጅ ሊኖረው ይችላል',
      fullName: 'ሙሉ ስም',
      phoneLabel: 'ስልክ',
      chooseRegion: 'ክልል ይምረጡ',
      preferredLanguage: 'ተመራጭ ቋንቋ',
      passwordHint: 'ለሥራ አስኪያጁ የሚሰጡት ጊዜያዊ የይለፍ ቃል ይፈጠራል።',
      nameRequired: 'ሙሉ ስም ያስገቡ።',
      phoneInvalid: 'የኢትዮጵያ ሞባይል ቁጥር ያስገቡ፣ ለምሳሌ +251914338756።',
      phoneTaken: 'ይህን ስልክ ሌላ የክልል ሥራ አስኪያጅ ይጠቀምበታል።',
      emailInvalid: 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ፣ ለምሳሌ name@mol.gov.et።',
      emailTaken: 'ይህን ኢሜይል ሌላ የክልል ሥራ አስኪያጅ ይጠቀምበታል።',
      regionRequired: 'ክልል ይምረጡ።',
      suspendTitle: (name) => `${name} ይታገድ?`,
      roleAndRegion: (region) => `የክልል ሥራ አስኪያጅ · ${region}`,
      suspendText: 'ከሥርዓቱ ይወጣሉ፤ መለያውን እንደገና እስኪያነቁት ድረስም መግባት አይችሉም። በክልሉ ያሉ ሌሎች ሥራ አስኪያጆች አይነኩም።',
      reason: 'ምክንያት',
      reasonRequired: 'ምክንያት ያስገቡ።',
      registered: (name, region) => `${name} ለ${region} የክልል ሥራ አስኪያጅ ሆነው ተመዝግበዋል።`,
      temporaryPassword: 'ጊዜያዊ የይለፍ ቃል',
      temporaryPasswordHint: 'በምስጢር ይስጧቸው። የሚታየው አንድ ጊዜ ብቻ ነው።',
      suspendedNotice: (name, region) => `${name} (${region}) ታግደዋል።`,
      activatedNotice: (name, region) => `${name} (${region}) እንደገና ንቁ ሆነዋል።`,
    },
    reports: {
      title: 'ሪፖርቶች',
      subtitle: 'አሃዞች በክልል። የክልል አቋራጭ ጉዞ የሚቆጠረው በሚነሳበት ክልል ነው።',
      exportCsv: 'CSV አውርድ',
      exportPdf: 'PDF አውርድ',
      type: 'የሪፖርት ዓይነት',
      from: 'ከ',
      to: 'እስከ',
      region: 'ክልል',
      allRegions: 'ሁሉም ክልሎች',
      dateRequired: 'ሁለቱንም ቀናት ይምረጡ።',
      endBeforeStart: 'የመጨረሻው ቀን ከመጀመሪያው ቀን በፊት መሆን አይችልም።',
      futureDate: 'ቀናቱ ወደፊት መሆን አይችሉም።',
      periodTooLong: 'የአንድ ዓመት ወይም ከዚያ ያነሰ ጊዜ ይምረጡ።',
      empty: 'ከተመረጡት ማጣሪያዎች ጋር የሚዛመድ መዝገብ የለም።',
      total: 'ድምር',
      updating: 'በማዘመን ላይ…',
      generated: (date, name) => `${date} በ${name} የተዘጋጀ`,
      chartTitle: (measure) => `${measure} በቀን`,
      chartSubtitle: 'ለተመረጡት ቀናትና ክልል',
      types: {
        departures: 'መነሻዎች',
        seatUse: 'የመቀመጫ አጠቃቀም',
        revenue: 'ገቢ',
        refunds: 'ተመላሽ ገንዘብ',
        interRegional: 'የክልል አቋራጭ ጉዞዎች',
        managerActivity: 'የክልል ሥራ አስኪያጆች እንቅስቃሴ',
      },
      columns: {
        region: 'ክልል',
        from: 'ከክልል',
        to: 'ወደ ክልል',
        departures: 'መነሻዎች',
        withinRegion: 'በክልሉ ውስጥ',
        interRegional: 'ወደ ሌላ ክልል',
        seatsOffered: 'የቀረቡ መቀመጫዎች',
        seatsSold: 'የተሸጡ መቀመጫዎች',
        occupancy: 'የተያዙ መቀመጫዎች (%)',
        revenueEtb: 'ገቢ (ብር)',
        refunds: 'ተመላሾች',
        refundedEtb: 'የተመለሰ (ብር)',
        activeManagers: 'ንቁ ሥራ አስኪያጆች',
        manager: 'የክልል ሥራ አስኪያጅ',
        status: 'ሁኔታ',
        assigned: 'የተመደቡ የመናኸሪያ ሥራ አስኪያጆች',
        removed: 'የተነሱ የመናኸሪያ ሥራ አስኪያጆች',
        lastAction: 'የመጨረሻ እርምጃ',
      },
    },
  },
  AO: {
    roleLabel: 'Hogganaa Federaalaa',
    signOut: "Ba'i",
    languageSwitcher: 'Afaan',
    primaryNavigation: 'Baafata ijoo',
    sections: { national: 'Biyyaalessaa', governance: 'Bulchiinsa', reports: 'Gabaasota' },
    nav: { dashboard: 'Daashboordii', regionalManagers: 'Hoggantoota Naannoo', reports: 'Gabaasota' },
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
      invalidCredentials: 'Imeelii yookaan jechi darbii dogoggora. Yoo yeroo shan walitti aansuun dogoggortan herregni daqiiqaa 15f cufama.',
      accountDisabled: "Herregni kun hojiin ala ta'eera. Gahee Developer qunnamaa.",
      tooManyRequests: "Yaaliin seenuu baay'ateera. Daqiiqaa muraasa eegaatii irra deebi'aa yaalaa.",
      sessionEnded: "Yeroon seensa keessanii xumurameera. Irra deebi'aa seenaa.",
      lockedOut: (m) =>
        `Yaalii milkaa'uu dhabe baay'een herregni cufameera. Daqiiqaa ${m} booda irra deebi'aa yaalaa.`,
      unavailable: "Amma seenuun hin danda'amu. Irra deebi'aa yaalaa.",
    },
    overview: {
      title: 'Ilaalcha Biyyaalessaa',
      allRegions: 'Naannolee hunda',
      today: "Har'a",
      departures: "Ka'umsa har'aa",
      departuresHint: (n) => `${n} gara naannoo biraatti`,
      seatsSold: 'Teessoo gurgurame',
      seatsSoldHint: (p) => `Teessoo dhiyaate keessaa ${p}%`,
      revenue: "Galii har'aa",
      revenueHint: "Taarifa imala har'aaf kaffalame",
      activeManagers: 'Hoggantoota Naannoo hojii irra jiran',
      activeManagersHint: (n) => (n === 0 ? 'Kan uggurame hin jiru' : `${n} uggurame`),
      regionsTitle: "Naannolee har'a",
      corridorsTitle: 'Daandiiwwan naannolee gidduu imala baayyee qaban',
      corridorsSubtitle: 'Imala guyyoota 7 darban naannoo tokkoo gara naannoo biraatti',
      viewReports: 'Gabaasota ilaali',
      viewManagers: 'Bulchi',
      regionsEmpty: "Hanga ammaatti naannoon galmaa'e hin jiru.",
      corridorsEmpty: 'Guyyoota 7 darban imalli naannolee gidduu hin jiru.',
    },
    managers: {
      title: 'Hoggantoota Naannoo',
      subtitle: 'Namoota naannoo tokkoon tokkoo bulchan galmeessi, uggurii fi hojiitti deebisi',
      counts: (total, active, suspended) => `Herrega ${total} · ${active} hojii irra · ${suspended} uggurame`,
      register: 'Hogganaa naannoo galmeessi',
      tableTitle: 'Herregoota',
      name: 'Maqaa',
      region: 'Naannoo',
      phone: 'Bilbila',
      email: 'Imeelii',
      status: 'Haala',
      actions: 'Tarkaanfiiwwan',
      active: 'Hojii irra',
      suspended: 'Uggurame',
      suspend: 'Ugguri',
      activate: 'Hojiitti deebisi',
      empty: "Hanga ammaatti Hogganaan Naannoo galmaa'e hin jiru.",
      awaitingTitle: 'Naannolee Hogganaa Naannoo hojii irra jiru hin qabne',
      awaitingSubtitle: "Hanga hogganaan galmaa'utti yookaan hojiitti deebi'utti buufatoota naannolee kanaa kan bulchu hin jiru.",
      awaitingNone: 'Naannoon hundi Hogganaa Naannoo hojii irra jiru qaba.',
      registerTitle: 'Hogganaa Naannoo Galmeessi',
      registerSubtitle: "Naannoon tokko hogganaa tokkoo ol qabaachuu danda'a",
      fullName: 'Maqaa guutuu',
      phoneLabel: 'Bilbila',
      chooseRegion: 'Naannoo filadhaa',
      preferredLanguage: 'Afaan filatamaa',
      passwordHint: 'Jechi darbii yeroo kan isaaf kennitan ni uumama.',
      nameRequired: 'Maqaa guutuu galchaa.',
      phoneInvalid: 'Lakkoofsa bilbilaa Itoophiyaa galchaa, fakkeenyaaf +251914338756.',
      phoneTaken: 'Bilbila kana Hogganaan Naannoo biraa fayyadama.',
      emailInvalid: 'Teessoo imeelii sirrii galchaa, fakkeenyaaf name@mol.gov.et.',
      emailTaken: 'Imeelii kana Hogganaan Naannoo biraa fayyadama.',
      regionRequired: 'Naannoo filadhaa.',
      suspendTitle: (name) => `${name} ugguramuu?`,
      roleAndRegion: (region) => `Hogganaa Naannoo · ${region}`,
      suspendText: "Sirna keessaa ni ba'u, hanga herrega isaanii hojiitti deebistanittis seenuu hin danda'an. Hoggantoonni naannoo sanaa biroo hin tuqaman.",
      reason: 'Sababa',
      reasonRequired: 'Sababa galchaa.',
      registered: (name, region) => `${name} Hogganaa Naannoo ${region} ta'ee galmaa'eera.`,
      temporaryPassword: 'Jecha darbii yeroo',
      temporaryPasswordHint: "Icciitiin kennaafii. Yeroo tokko qofa mul'ata.",
      suspendedNotice: (name, region) => `${name} (${region}) uggurameera.`,
      activatedNotice: (name, region) => `${name} (${region}) hojiitti deebi'eera.`,
    },
    reports: {
      title: 'Gabaasota',
      subtitle: "Lakkoofsa naannoo naannoodhaan. Imalli naannolee gidduu naannoo irraa ka'u jalatti lakkaa'ama.",
      exportCsv: 'CSV baasi',
      exportPdf: 'PDF baasi',
      type: 'Gosa gabaasaa',
      from: 'Irraa',
      to: 'Hanga',
      region: 'Naannoo',
      allRegions: 'Naannolee hunda',
      dateRequired: 'Guyyoota lamaanuu filadhaa.',
      endBeforeStart: "Guyyaan dhumaa guyyaa jalqabaa dura ta'uu hin danda'u.",
      futureDate: "Guyyoonni gara fuulduraa ta'uu hin danda'an.",
      periodTooLong: 'Yeroo waggaa tokkoo yookaan isaa gadii filadhaa.',
      empty: 'Galmeen calaltuu filatameen walsimu hin jiru.',
      total: "Ida'ama",
      updating: 'Haaromfamaa jira…',
      generated: (date, name) => `${date} ${name}n kan qophaa'e`,
      chartTitle: (measure) => `${measure} guyyaa guyyaan`,
      chartSubtitle: 'Guyyootaa fi naannoo filatameef',
      types: {
        departures: "Ka'umsa",
        seatUse: 'Itti fayyadama teessoo',
        revenue: 'Galii',
        refunds: "Maallaqa deebi'e",
        interRegional: 'Imala naannolee gidduu',
        managerActivity: 'Sochii Hoggantoota Naannoo',
      },
      columns: {
        region: 'Naannoo',
        from: 'Naannoo irraa',
        to: 'Gara naannoo',
        departures: "Ka'umsa",
        withinRegion: 'Naannoo keessa',
        interRegional: 'Gara naannoo biraa',
        seatsOffered: 'Teessoo dhiyaate',
        seatsSold: 'Teessoo gurgurame',
        occupancy: 'Teessoo guutame (%)',
        revenueEtb: 'Galii (ETB)',
        refunds: "Deebi'ii",
        refundedEtb: "Kan deebi'e (ETB)",
        activeManagers: 'Hoggantoota hojii irra',
        manager: 'Hogganaa Naannoo',
        status: 'Haala',
        assigned: 'Hoggantoota Buufataa ramadaman',
        removed: 'Hoggantoota Buufataa kaafaman',
        lastAction: 'Tarkaanfii dhumaa',
      },
    },
  },
};
