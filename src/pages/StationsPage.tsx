import { useState } from 'react';
import { fetchOfficialRoutes } from '../api/fares.api';
import { fetchStations, setStationActive } from '../api/stations.api';
import { AddStationModal } from '../components/AddStationModal';
import { AuditNotice } from '../components/AuditNotice';
import { ConfirmModal } from '../components/ConfirmModal';
import { LoadStatus } from '../components/LoadStatus';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, Station } from '../types';

interface StationsPageProps {
  lang: Language;
  actorName: string;
}

type Notice =
  | { kind: 'saved'; action: 'CREATE' | 'DEACTIVATE' | 'RESTORE'; station: Station }
  | { kind: 'inUse'; station: Station; routes: number }
  | { kind: 'saveFailed' };

async function loadStations() {
  const [stations, routes] = await Promise.all([fetchStations(), fetchOfficialRoutes()]);
  return { stations, activeRoutes: routes.filter((r) => r.isActive) };
}

export function StationsPage({ lang, actorName }: StationsPageProps) {
  const { stations: t, managers: m, common } = TRANSLATIONS[lang];
  const { state, retry, refresh } = useLoad(loadStations);
  const [adding, setAdding] = useState(false);
  const [deactivating, setDeactivating] = useState<Station | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleSaved = (action: 'CREATE' | 'DEACTIVATE' | 'RESTORE', station: Station) => {
    setAdding(false);
    setDeactivating(null);
    setNotice({ kind: 'saved', action, station });
    refresh();
  };

  const handleRestore = async (station: Station) => {
    try {
      await setStationActive(station.id, true, actorName);
      handleSaved('RESTORE', station);
    } catch {
      setNotice({ kind: 'saveFailed' });
    }
  };

  const header = (
    <div className="page-header">
      <div>
        <h1 className="page-title">{t.title}</h1>
        <p className="page-subtitle">{t.subtitle}</p>
      </div>
    </div>
  );

  if (state.phase !== 'ready') {
    return (
      <div>
        {header}
        <LoadStatus phase={state.phase} lang={lang} onRetry={retry} />
      </div>
    );
  }

  const { stations, activeRoutes } = state.data;
  const routeCount = (station: Station) =>
    activeRoutes.filter((r) => r.originStationId === station.id || r.destinationStationId === station.id).length;
  const activeCount = stations.filter((s) => s.isActive).length;

  const handleDeactivate = (station: Station) => {
    const routes = routeCount(station);
    if (routes > 0) setNotice({ kind: 'inUse', station, routes });
    else setDeactivating(station);
  };

  return (
    <div>
      {header}

      {notice?.kind === 'saved' && (
        <AuditNotice
          message={t.saved[notice.action](notice.station.name)}
          entry={`Audit_Logs · ${notice.action} · Stations / ${notice.station.id} · actor ${actorName} · Web`}
        />
      )}
      {notice?.kind === 'inUse' && <p className="error-notice" role="alert">{t.inUse(notice.station.name, notice.routes)}</p>}
      {notice?.kind === 'saveFailed' && <p className="error-notice" role="alert">{common.saveFailed}</p>}

      <div className="page-toolbar">
        <p>{t.counts(stations.length, activeCount, stations.length - activeCount)}</p>
        <button type="button" className="btn btn-primary" onClick={() => setAdding(true)}>{t.add}</button>
      </div>

      <section className="card panel" aria-labelledby="stations-title">
        <h2 id="stations-title" className="panel-title">{t.tableTitle}</h2>
        <p className="panel-subtitle">{t.tableSubtitle}</p>
        {stations.length === 0 ? (
          <p className="state-message">{t.empty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="stations-title" className="table-wrapper panel-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t.name}</th>
                  <th scope="col">{t.city}</th>
                  <th scope="col">{m.region}</th>
                  <th scope="col">{t.activeRoutes}</th>
                  <th scope="col">{m.status}</th>
                  <th scope="col"><span className="sr-only">{m.actions}</span></th>
                </tr>
              </thead>
              <tbody>
                {stations.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.city}</td>
                    <td>{s.region}</td>
                    <td className="mono">{routeCount(s)}</td>
                    <td>
                      <span className={`badge ${s.isActive ? 'badge-active' : 'badge-deactivated'}`}>
                        {s.isActive ? m.active : m.deactivated}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn-link"
                        aria-label={`${s.isActive ? m.deactivate : m.restore}: ${s.name}`}
                        onClick={() => (s.isActive ? handleDeactivate(s) : handleRestore(s))}
                      >
                        {s.isActive ? m.deactivate : m.restore}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {adding && (
        <AddStationModal
          lang={lang}
          actorName={actorName}
          onClose={() => setAdding(false)}
          onAdded={(station) => handleSaved('CREATE', station)}
        />
      )}
      {deactivating && (
        <ConfirmModal
          title={m.deactivateTitle(deactivating.name)}
          subtitle={`${deactivating.city} · ${deactivating.region}`}
          text={t.deactivateText}
          note={t.deactivateNote}
          confirmLabel={m.deactivate}
          lang={lang}
          onClose={() => setDeactivating(null)}
          onConfirm={async () => {
            await setStationActive(deactivating.id, false, actorName);
            handleSaved('DEACTIVATE', deactivating);
          }}
        />
      )}
    </div>
  );
}
