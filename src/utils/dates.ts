/** Calendar dates are plain YYYY-MM-DD strings, so they never shift with the viewer's time zone. */
export type IsoDate = string;

export function todayInAddisAbaba(): IsoDate {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date());
}
