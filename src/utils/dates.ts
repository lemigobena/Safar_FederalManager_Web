/** Calendar dates are plain YYYY-MM-DD strings, so they never shift with the viewer's time zone. */
export type IsoDate = string;

export function todayInAddisAbaba(): IsoDate {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date());
}

/** Current time as YYYY-MM-DD HH:MM:SS in UTC, the format Audit_Logs uses. */
export function nowInUtc(): string {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

/** Current Ethiopian time as YYYY-MM-DD HH:MM. */
export function nowInAddisAbaba(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Addis_Ababa', dateStyle: 'short', timeStyle: 'short' }).format(new Date());
}

export function isIsoDate(value: string | null): value is IsoDate {
  return value !== null && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
}

/** The default period on report and compliance pages. */
export function lastSevenDays(): { from: IsoDate; to: IsoDate } {
  const to = todayInAddisAbaba();
  return { from: addDays(to, -6), to };
}

/** The Monday on or before the given date. */
export function startOfWeek(date: IsoDate): IsoDate {
  return addDays(date, -((new Date(date).getUTCDay() + 6) % 7));
}
