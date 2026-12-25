import type { DailyFigures, Figures } from '../types';
import { formatCount } from '../utils/format';

interface DailyChartProps {
  title: string;
  subtitle: string;
  days: DailyFigures[];
  measure: keyof Figures;
}

/** One bar per day, as in the Station Manager portal. */
export function DailyChart({ title, subtitle, days, measure }: DailyChartProps) {
  const highest = Math.max(1, ...days.map((day) => day[measure]));
  return (
    <section className="card section-card" aria-labelledby="chart-title">
      <div className="section-card-head">
        <div>
          <h2 id="chart-title" className="section-title">{title}</h2>
          <p className="page-subtitle">{subtitle}</p>
        </div>
      </div>
      <ul className="bar-chart" tabIndex={0} aria-labelledby="chart-title">
        {days.map((day) => (
          <li key={day.date} className="bar-column" title={`${day.date}: ${formatCount(day[measure])}`}>
            <span className="sr-only">{day.date}: {formatCount(day[measure])}</span>
            <span className="bar-track">
              <span className="bar" style={{ height: `${(100 * day[measure]) / highest}%` }} />
            </span>
            <span aria-hidden="true">{day.date.slice(5)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
