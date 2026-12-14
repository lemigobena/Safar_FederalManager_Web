import { useEffect, useState } from 'react';
import { fetchNationalOverview } from '../api/overview.api';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NationalOverview } from '../types';
import { formatLongDate } from '../utils/format';
import { NationalOverviewPage } from './NationalOverviewPage';

type LoadState =
  | { phase: 'loading' }
  | { phase: 'failed' }
  | { phase: 'ready'; overview: NationalOverview };

/** Loads the national figures and shows NationalOverviewPage once they arrive. */
export function DashboardPage({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].overview;
  const [state, setState] = useState<LoadState>({ phase: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [today] = useState(() => new Date());

  useEffect(() => {
    let active = true;
    fetchNationalOverview().then(
      (overview) => active && setState({ phase: 'ready', overview }),
      () => active && setState({ phase: 'failed' }),
    );
    return () => {
      active = false;
    };
  }, [attempt]);

  const retry = () => {
    setState({ phase: 'loading' });
    setAttempt((n) => n + 1);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">
            {t.allRegions} · {t.today}, {formatLongDate(today, lang)}
          </p>
        </div>
      </div>

      {state.phase === 'loading' && <p className="card state-message" role="status">{t.loading}</p>}
      {state.phase === 'failed' && (
        <div className="card state-message" role="alert">
          <p>{t.loadFailed}</p>
          <button type="button" className="btn btn-outline" onClick={retry}>{t.retry}</button>
        </div>
      )}
      {state.phase === 'ready' && <NationalOverviewPage overview={state.overview} lang={lang} />}
    </div>
  );
}
