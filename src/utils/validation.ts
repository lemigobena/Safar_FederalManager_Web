const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ETHIOPIAN_MOBILE = /^\+251[79]\d{8}$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/** Turns 0911…, 251911… or +251 911 … into E.164, or returns null if it is not an Ethiopian mobile. */
export function toEthiopianPhone(value: string): string | null {
  const digits = value.replace(/[\s()-]/g, '');
  const phone = digits.replace(/^(?:\+?251|0)?(?=[79]\d{8}$)/, '+251');
  return ETHIOPIAN_MOBILE.test(phone) ? phone : null;
}

/** Reads a fare such as 465, 465.50 or 1,150.00. Returns null unless it is above 0 with at most two decimals. */
export function parseFare(value: string): number | null {
  const text = value.trim();
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(text)) return null;
  const fare = Number(text.replaceAll(',', ''));
  return fare > 0 ? fare : null;
}

/** Reads a whole number of stops from 0 to max, or returns null. */
export function parseStops(value: string, max: number): number | null {
  const text = value.trim();
  if (!/^\d{1,4}$/.test(text)) return null;
  const stops = Number(text);
  return stops <= max ? stops : null;
}
