/** Calendar dates are plain YYYY-MM-DD strings, so they never shift with the viewer's time zone. */
export type IsoDate = string;

export function todayInAddisAbaba(): IsoDate {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date());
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
