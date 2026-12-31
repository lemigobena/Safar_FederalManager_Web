import { useState } from 'react';
import { fetchOfficialRoutes, setRouteActive } from '../api/fares.api';
import { fetchStations } from '../api/stations.api';
import { AddRouteModal } from '../components/AddRouteModal';
import { AuditNotice } from '../components/AuditNotice';
import { ConfirmModal } from '../components/ConfirmModal';
import { EditRouteModal } from '../components/EditRouteModal';
import { LoadStatus } from '../components/LoadStatus';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, OfficialRoute } from '../types';
import { describeRouteChange, formatEtb } from '../utils/format';

interface OfficialFaresPageProps {
  lang: Language;
  actorName: string;
}

type RouteAction = 'CREATE' | 'UPDATE' | 'DEACTIVATE' | 'RESTORE';
type Notice =
  | { kind: 'saved'; action: RouteAction; route: OfficialRoute; before?: OfficialRoute }
  | { kind: 'stationInactive' }
  | { kind: 'saveFailed' };

async function loadRoutes() {
  const [routes, stations] = await Promise.all([fetchOfficialRoutes(), fetchStations()]);
  return { routes, activeStations: stations.filter((s) => s.isActive) };
}

const nameOf = (route: OfficialRoute) => `${route.origin} – ${route.destination}`;

export function OfficialFaresPage({ lang, actorName }: OfficialFaresPageProps) {
  const { fares: t, managers: m, common } = TRANSLATIONS[lang];
  const { state, retry, refresh } = useLoad(loadRoutes);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<OfficialRoute | null>(null);
  const [deactivating, setDeactivating] = useState<OfficialRoute | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleSaved = (action: RouteAction, route: OfficialRoute, before?: OfficialRoute) => {
    setAdding(false);
    setEditing(null);
    setDeactivating(null);
    setNotice({ kind: 'saved', action, route, before });
    refresh();
  };

  const handleRestore = async (route: OfficialRoute) => {
    try {
      if (await setRouteActive(route.id, true, actorName)) handleSaved('RESTORE', route);
      else setNotice({ kind: 'stationInactive' });
    } catch {
      setNotice({ kind: 'saveFailed' });
    }
  };

  const auditLine = (saved: Extract<Notice, { kind: 'saved' }>) => [
    'Audit_Logs',
    saved.action,
    `Routes / ${saved.route.id}`,
    ...(saved.before ? [describeRouteChange(saved.before, saved.route, t.stopCount)] : []),
    `actor ${actorName}`,
    'Web',
  ].join(' · ');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>
      </div>

      {notice?.kind === 'saved' ? (
        <AuditNotice message={t.saved[notice.action](nameOf(notice.route))} entry={auditLine(notice)} />
      ) : (
        <p className="info-banner">{t.banner}</p>
      )}
      {notice?.kind === 'stationInactive' && <p className="error-notice" role="alert">{t.stationInactive}</p>}
      {notice?.kind === 'saveFailed' && <p className="error-notice" role="alert">{common.saveFailed}</p>}

      {state.phase === 'ready' ? (
        <section className="card panel" aria-labelledby="fares-title">
          <div className="panel-heading">
            <div>
              <h2 id="fares-title" className="panel-title">{t.tableTitle}</h2>
              <p className="panel-subtitle">{t.tableSubtitle}</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>{t.addRoute}</button>
          </div>
          {state.data.routes.length === 0 ? (
            <p className="state-message">{t.empty}</p>
          ) : (
            <div tabIndex={0} role="region" aria-labelledby="fares-title" className="table-wrapper panel-table">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{t.route}</th>
                    <th scope="col">{t.stops}</th>
                    <th scope="col">{t.officialFare}</th>
                    <th scope="col">{t.lastChanged}</th>
                    <th scope="col">{t.changedBy}</th>
                    <th scope="col">{m.status}</th>
                    <th scope="col"><span className="sr-only">{t.actions}</span></th>
                  </tr>
                </thead>
                <tbody>
                  {state.data.routes.map((r) => (
                    <tr key={r.id}>
                      <td>
                        {nameOf(r)}
                        <span className="route-stations">{r.originStation} → {r.destinationStation}</span>
                      </td>
                      <td className="mono">{r.stops}</td>
                      <td className="mono">{formatEtb(r.officialFareEtb)} ETB</td>
                      <td className="mono">{r.lastChanged}</td>
                      <td>{r.changedBy}</td>
                      <td>
                        <span className={`badge ${r.isActive ? 'badge-active' : 'badge-deactivated'}`}>
                          {r.isActive ? m.active : m.deactivated}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          {r.isActive && (
                            <button type="button" className="btn-link" aria-label={`${t.edit}: ${nameOf(r)}`} onClick={() => setEditing(r)}>
                              {t.edit}
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-link"
                            aria-label={`${r.isActive ? m.deactivate : m.restore}: ${nameOf(r)}`}
                            onClick={() => (r.isActive ? setDeactivating(r) : handleRestore(r))}
                          >
                            {r.isActive ? m.deactivate : m.restore}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      )}

      {adding && state.phase === 'ready' && (
        <AddRouteModal
          stations={state.data.activeStations}
          lang={lang}
          actorName={actorName}
          onClose={() => setAdding(false)}
          onAdded={(route) => handleSaved('CREATE', route)}
        />
      )}
      {deactivating && (
        <ConfirmModal
          title={m.deactivateTitle(nameOf(deactivating))}
          subtitle={`${deactivating.originStation} → ${deactivating.destinationStation}`}
          text={t.deactivateText}
          note={t.deactivateNote}
          confirmLabel={m.deactivate}
          lang={lang}
          onClose={() => setDeactivating(null)}
          onConfirm={async () => {
            await setRouteActive(deactivating.id, false, actorName);
            handleSaved('DEACTIVATE', deactivating);
          }}
        />
      )}
      {editing && (
        <EditRouteModal
          route={editing}
          lang={lang}
          actorName={actorName}
          onClose={() => setEditing(null)}
          onSaved={(after) => handleSaved('UPDATE', after, editing)}
        />
      )}
    </div>
  );
}
