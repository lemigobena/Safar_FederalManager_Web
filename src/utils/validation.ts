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
