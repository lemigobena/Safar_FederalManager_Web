import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import type { SectionKey } from '../i18n/translations';
import type { Language } from '../types';

interface DashboardLayoutProps {
  managerName: string;
  lang: Language;
  onLangChange: (lang: Language) => void;
  onLogout: () => void;
}

const SECTION_BY_PATH: Record<string, SectionKey> = {
  '/regional-managers': 'governance',
  '/stations': 'governance',
  '/fares': 'governance',
  '/reports': 'reports',
  '/flagged': 'compliance',
  '/audit': 'audit',
};

export function DashboardLayout({ managerName, lang, onLangChange, onLogout }: DashboardLayoutProps) {
  const { pathname } = useLocation();
  const section = SECTION_BY_PATH[pathname.replace(/\/+$/, '')] ?? 'national';

  return (
    <div className="app-shell">
      <Sidebar lang={lang} />
      <div className="main-col">
        <Navbar
          section={section}
          managerName={managerName}
          lang={lang}
          onLangChange={onLangChange}
          onLogout={onLogout}
        />
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}
