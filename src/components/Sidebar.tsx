import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'National Dashboard' },
  { to: '/national', label: 'Regions & Fares' },
  { to: '/reports', label: '7 Ministry Reports' },
  { to: '/flagged', label: 'Flagged Trips' },
  { to: '/audit', label: 'Audit Logs' },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div><div className="brand-name">SAFAR</div><div className="brand-role">Ministry of Logistics</div></div>
      </div>
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}
