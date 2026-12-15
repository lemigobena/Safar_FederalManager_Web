import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface LoadStatusProps {
  phase: 'loading' | 'failed';
  lang: Language;
  onRetry: () => void;
}

export function LoadStatus({ phase, lang, onRetry }: LoadStatusProps) {
  const t = TRANSLATIONS[lang].common;
  if (phase === 'loading') {
    return <p className="card state-message" role="status">{t.loading}</p>;
  }
  return (
    <div className="card state-message" role="alert">
      <p>{t.loadFailed}</p>
      <button type="button" className="btn btn-outline" onClick={onRetry}>{t.retry}</button>
    </div>
  );
}
