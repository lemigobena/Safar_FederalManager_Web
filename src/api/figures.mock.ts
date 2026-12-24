import type { CorridorFigures, DailyFigures, Figures, Region, RegionFigures } from '../types';
import { addDays, todayInAddisAbaba, type IsoDate } from '../utils/dates';

/** Sample regions. They come from the Regions table once Safar_Backend is connected. */
export const REGIONS: Region[] = [
  ['AA', 'Addis Ababa'], ['OR', 'Oromia'], ['AM', 'Amhara'], ['SD', 'Sidama'], ['TG', 'Tigray'], ['AF', 'Afar'],
  ['SM', 'Somali'], ['HR', 'Harari'], ['GA', 'Gambela'], ['BG', 'Benishangul-Gumuz'], ['CE', 'Central Ethiopia'],
  ['SE', 'South Ethiopia'], ['SW', 'South West Ethiopia'], ['DD', 'Dire Dawa'],
].map(([id, name]) => ({ id, name }));

const SERVICES = [
  { from: 'AA', to: 'SD', fareEtb: 420, trips: 6 },
  { from: 'AA', to: 'AM', fareEtb: 980, trips: 5 },
  { from: 'AA', to: 'OR', fareEtb: 180, trips: 9 },
  { from: 'AA', to: 'DD', fareEtb: 1150, trips: 3 },
  { from: 'OR', to: 'AA', fareEtb: 180, trips: 8 },
  { from: 'OR', to: 'OR', fareEtb: 150, trips: 5 },
  { from: 'SD', to: 'AA', fareEtb: 420, trips: 5 },
  { from: 'AM', to: 'AA', fareEtb: 980, trips: 4 },
  { from: 'AM', to: 'AM', fareEtb: 260, trips: 3 },
];
const FIRST_RECORD: IsoDate = '2026-11-01';
const SEATS = 45;

/** Repeatable number from 0 to 1, so the same day always gives the same figures. */
function sample(seed: string): number {
  let hash = 2166136261;
  for (const char of seed) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
  return ((hash ^ (hash >>> 13)) >>> 0) / 4294967296;
}

interface ServiceDay extends Figures { date: IsoDate; from: string; to: string }

function serviceDays(from: IsoDate, to: IsoDate, regionId: string): ServiceDay[] {
  const today = todayInAddisAbaba();
  const days: ServiceDay[] = [];
  for (let date = from > FIRST_RECORD ? from : FIRST_RECORD; date <= to && date <= today; date = addDays(date, 1)) {
    for (const service of SERVICES) {
      if (regionId && service.from !== regionId) continue;
      const seed = `${date}/${service.from}/${service.to}`;
      const departures = service.trips + Math.floor(sample(`${seed}/trips`) * 4) - 1;
      const seatsOffered = departures * SEATS;
      const seatsSold = Math.round(seatsOffered * (0.6 + sample(`${seed}/sold`) * 0.38));
      const refunds = Math.floor(sample(`${seed}/refunds`) * 4);
      days.push({
        date, from: service.from, to: service.to, departures, seatsOffered, seatsSold, refunds,
        interRegional: service.from === service.to ? 0 : departures,
        revenueEtb: seatsSold * service.fareEtb,
        refundedEtb: refunds * service.fareEtb,
      });
    }
  }
  return days;
}

export function sum(rows: Figures[]): Figures {
  const total: Figures = { departures: 0, interRegional: 0, seatsOffered: 0, seatsSold: 0, revenueEtb: 0, refunds: 0, refundedEtb: 0 };
  for (const row of rows) for (const key of Object.keys(total) as (keyof Figures)[]) total[key] += row[key];
  return total;
}

const nameOf = (id: string) => REGIONS.find((r) => r.id === id)?.name ?? id;

export function sampleFigures(from: IsoDate, to: IsoDate, regionId: string) {
  const rows = serviceDays(from, to, regionId);
  const regions: Omit<RegionFigures, 'activeManagers'>[] = REGIONS
    .filter((r) => !regionId || r.id === regionId)
    .map((r) => ({ regionId: r.id, region: r.name, ...sum(rows.filter((d) => d.from === r.id)) }));
  const corridors: CorridorFigures[] = SERVICES
    .filter((s) => s.from !== s.to && rows.some((d) => d.from === s.from && d.to === s.to))
    .map((s) => ({ from: nameOf(s.from), to: nameOf(s.to), ...sum(rows.filter((d) => d.from === s.from && d.to === s.to)) }))
    .sort((a, b) => b.departures - a.departures);
  const days: DailyFigures[] = [...new Set(rows.map((d) => d.date))].map((date) => ({ date, ...sum(rows.filter((d) => d.date === date)) }));
  return { totals: sum(rows), regions, corridors, days };
}
