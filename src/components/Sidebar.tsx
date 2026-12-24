import { NavLink } from 'react-router-dom';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

type NavIconKind = 'dash' | 'managers' | 'reports';

function NavIcon({ kind }: { kind: NavIconKind }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (kind === 'dash') {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    );
  }
  if (kind === 'managers') {
    return (
      <svg {...props}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M3 3v18h18" />
      <path d="M18 17V9M13 17V5M8 17v-3" />
    </svg>
  );
}

export function Sidebar({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const items: Array<{ to: string; label: string; icon: NavIconKind }> = [
    { to: '/', label: t.nav.dashboard, icon: 'dash' },
    { to: '/regional-managers', label: t.nav.regionalManagers, icon: 'managers' },
    { to: '/reports', label: t.nav.reports, icon: 'reports' },
  ];

  return (
    <aside className="sf-sidebar" aria-label={t.primaryNavigation}>
      <div className="sf-sb-brand sf-sb-brand-vertical">
        <img
          src="/safar-logo-vertical-light.svg"
          alt="Safar"
          className="sf-sb-logo-vertical"
        />
      </div>

      <nav className="sf-sb-nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `sf-sb-link${isActive ? ' active' : ''}`}
          >
            <span className="sf-sb-link-inner">
              <span className="sf-sb-icon">
                <NavIcon kind={item.icon} />
              </span>
              <span>{item.label}</span>
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sf-sb-footer">
        <div className="sf-sb-status-card">
          <div className="sf-sb-status-label">Ministry Portal</div>
          <div className="sf-sb-status-value">
            <span className="sf-sb-status-dot" aria-hidden="true" />
            <span>National Oversight</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
