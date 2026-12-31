/** Calendar dates are plain YYYY-MM-DD strings, so they never shift with the viewer's time zone. */
export type IsoDate = string;

export function todayInAddisAbaba(): IsoDate {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date());
}

export function addDays(date: IsoDate, days: number): IsoDate {
  return new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);
}

/** Number of days in a period, both ends included. */
export function countDays(from: IsoDate, to: IsoDate): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1;
}

/** The default report period: the last 14 days, as in the Station Manager portal. */
export function lastFourteenDays(): { from: IsoDate; to: IsoDate } {
  const to = todayInAddisAbaba();
  return { from: addDays(to, -13), to };
}
