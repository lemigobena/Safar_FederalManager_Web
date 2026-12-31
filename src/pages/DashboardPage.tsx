import { useState } from 'react';
import { fetchNationalOverview } from '../api/overview.api';
import { LoadStatus } from '../components/LoadStatus';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';
import { formatLongDate } from '../utils/format';
import { NationalOverviewPage } from './NationalOverviewPage';

/** Loads the national figures and shows NationalOverviewPage once they arrive. */
export function DashboardPage({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].overview;
  const { state, retry } = useLoad(fetchNationalOverview);
  const [today] = useState(() => new Date());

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

      {state.phase === 'ready' ? (
        <NationalOverviewPage overview={state.data} lang={lang} />
      ) : (
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      )}
    </div>
  );
}
