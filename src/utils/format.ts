import { LOCALES } from '../i18n/language';
import type { Language } from '../types';
import type { IsoDate } from './dates';

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}

/** Shortens large ETB totals for KPI cards, e.g. 2,460,000 becomes 2.46M. */
export function formatCompactEtb(value: number): string {
  if (value < 1_000_000) return formatCount(value);
  return `${(value / 1_000_000).toFixed(2)}M`;
}

// Browsers ship no Afaan Oromo date data and would fall back to English.
const OROMO_MONTHS = [
  'Amajjii', 'Guraandhala', 'Bitootessa', 'Ebla', 'Caamsaa', 'Waxabajjii',
  'Adoolessa', 'Hagayya', 'Fuulbana', 'Onkololeessa', 'Sadaasa', 'Muddee',
];

/** Long date in Ethiopian local time, on the Gregorian calendar used across Safar. */
export function formatLongDate(date: Date, lang: Language): string {
  const timeZone = 'Africa/Addis_Ababa';
  if (lang === 'AO') {
    const [year, month, day] = new Intl.DateTimeFormat('en-CA', { timeZone }).format(date).split('-').map(Number);
    return `${day} ${OROMO_MONTHS[month - 1]} ${year}`;
  }
  return new Intl.DateTimeFormat(`${LOCALES[lang]}-u-ca-gregory`, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(date);
}

/** Date range such as "1–7 Dec 2026", or "28 Nov 2026 – 3 Dec 2026" across months. */
export function formatPeriod(from: IsoDate, to: IsoDate, lang: Language, month: 'short' | 'long' = 'short'): string {
  // Short Amharic dates put the month first, which would break "1–7"; long ones do not.
  const monthStyle = lang === 'AM' ? 'long' : month;
  const format = (date: IsoDate) => (lang === 'AO'
    ? formatLongDate(new Date(date), lang)
    : new Intl.DateTimeFormat(`${LOCALES[lang]}-u-ca-gregory`, { day: 'numeric', month: monthStyle, year: 'numeric', timeZone: 'UTC' })
        .format(new Date(date)));
  if (from === to) return format(to);
  if (from.slice(0, 7) === to.slice(0, 7)) return `${Number(from.slice(8))}–${format(to)}`;
  return `${format(from)} – ${format(to)}`;
}

/** A moment as a short date in Ethiopian time, such as "7 Dec 2026". */
export function formatShortDate(isoTime: string, lang: Language): string {
  const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Addis_Ababa' }).format(new Date(isoTime));
  return formatPeriod(day, day, lang);
}
