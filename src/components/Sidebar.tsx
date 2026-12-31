import { NavLink } from 'react-router-dom';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

function NavIcon({ kind }: { kind: 'dash' | 'managers' | 'stations' | 'fares' | 'reports' | 'flagged' | 'audit' }) {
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
  if (kind === 'stations') {
    return (
      <svg {...props}>
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
      </svg>
    );
  }
  if (kind === 'fares') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 2 5 2 5 4a2.5 2.5 0 0 1-5 0" />
        <path d="M12 6v12" />
      </svg>
    );
  }
  if (kind === 'reports') {
    return (
      <svg {...props}>
        <path d="M3 3v18h18" />
        <path d="M18 17V9M13 17V5M8 17v-3" />
      </svg>
    );
  }
  if (kind === 'flagged') {
    return (
      <svg {...props}>
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </svg>
  );
}

export function Sidebar({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const items: Array<{ to: string; label: string; icon: 'dash' | 'managers' | 'stations' | 'fares' | 'reports' | 'flagged' | 'audit' }> = [
    { to: '/', label: t.nav.dashboard, icon: 'dash' },
    { to: '/regional-managers', label: t.nav.regionalManagers, icon: 'managers' },
    { to: '/stations', label: t.nav.stations, icon: 'stations' },
    { to: '/fares', label: t.nav.fares, icon: 'fares' },
    { to: '/reports', label: t.nav.reports, icon: 'reports' },
    { to: '/flagged', label: t.nav.flagged, icon: 'flagged' },
    { to: '/audit', label: t.nav.audit, icon: 'audit' },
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
