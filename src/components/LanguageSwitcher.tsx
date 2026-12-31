import { LANGUAGES } from '../i18n/language';
import type { Language } from '../types';

interface LanguageSwitcherProps {
  lang: Language;
  label: string;
  onChange: (lang: Language) => void;
  variant: 'topbar' | 'card';
}

export function LanguageSwitcher({ lang, label, onChange, variant }: LanguageSwitcherProps) {
  return (
    <div className={`lang-switch lang-switch-${variant}`} role="group" aria-label={label}>
      {LANGUAGES.map((code) => (
        <button key={code} type="button" aria-pressed={lang === code} onClick={() => onChange(code)}>
          {code}
        </button>
      ))}
    </div>
  );
}
