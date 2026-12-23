import { NavLink } from 'react-router-dom';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

export function Sidebar({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const items = [
    { to: '/', label: t.nav.dashboard },
    { to: '/regional-managers', label: t.nav.regionalManagers },
    { to: '/stations', label: t.nav.stations },
    { to: '/fares', label: t.nav.fares },
    { to: '/reports', label: t.nav.reports },
    { to: '/flagged', label: t.nav.flagged },
    { to: '/audit', label: t.nav.audit },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-name">SAFAR</div>
        <div className="brand-role">{t.roleLabel}</div>
      </div>
      <nav className="sidebar-nav" aria-label={t.primaryNavigation}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
