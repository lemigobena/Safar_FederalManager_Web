import { TRANSLATIONS, type SectionKey } from '../i18n/translations';
import type { Language } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  section: SectionKey;
  managerName: string;
  lang: Language;
  onLangChange: (lang: Language) => void;
  onLogout: () => void;
}

export function Navbar({ section, managerName, lang, onLangChange, onLogout }: NavbarProps) {
  const t = TRANSLATIONS[lang];
  return (
    <header className="topbar">
      <div className="topbar-title">
        SAFAR • {t.roleLabel} — {t.sections[section]}
      </div>
      <div className="topbar-actions">
        <LanguageSwitcher variant="topbar" lang={lang} label={t.languageSwitcher} onChange={onLangChange} />
        <span className="topbar-user">
          {managerName} · {t.roleLabel}
        </span>
        <button type="button" className="btn-ghost-light" onClick={onLogout}>
          {t.signOut}
        </button>
      </div>
    </header>
  );
}
