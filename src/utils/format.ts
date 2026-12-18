import { LOCALES } from '../i18n/language';
import type { Language, OfficialRoute } from '../types';

export function formatCount(value: number): string {
  return value.toLocaleString('en-US');
}

export function formatEtb(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

type RouteValues = Pick<OfficialRoute, 'officialFareEtb' | 'stops'>;

/** What changed on a route, e.g. "420.00 → 465.00 ETB · 3 stops → 4 stops". Empty when nothing did. */
export function describeRouteChange(before: RouteValues, after: RouteValues, stopCount: (stops: number) => string): string {
  const parts: string[] = [];
  if (before.officialFareEtb !== after.officialFareEtb) {
    parts.push(`${formatEtb(before.officialFareEtb)} → ${formatEtb(after.officialFareEtb)} ETB`);
  }
  if (before.stops !== after.stops) parts.push(`${stopCount(before.stops)} → ${stopCount(after.stops)}`);
  return parts.join(' · ');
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
