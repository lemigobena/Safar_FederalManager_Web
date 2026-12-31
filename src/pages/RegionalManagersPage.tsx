import { useState } from 'react';
import { fetchRegionalManagers, setRegionalManagerActive } from '../api/regions.api';
import { AuditNotice } from '../components/AuditNotice';
import { ConfirmModal } from '../components/ConfirmModal';
import { LoadStatus } from '../components/LoadStatus';
import { RegisterManagerModal } from '../components/RegisterManagerModal';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, RegionalManagerAccount } from '../types';

interface RegionalManagersPageProps {
  lang: Language;
  actorName: string;
}

type Change = 'registered' | 'deactivatedNotice' | 'restoredNotice';
type Notice =
  | { kind: 'saved'; change: Change; manager: RegionalManagerAccount }
  | { kind: 'regionTaken'; region: string }
  | { kind: 'saveFailed' };

const AUDIT_ACTION: Record<Change, string> = {
  registered: 'CREATE',
  deactivatedNotice: 'DEACTIVATE',
  restoredNotice: 'RESTORE',
};

export function RegionalManagersPage({ lang, actorName }: RegionalManagersPageProps) {
  const { managers: t, common } = TRANSLATIONS[lang];
  const { state, retry, refresh } = useLoad(fetchRegionalManagers);
  const [registering, setRegistering] = useState(false);
  const [deactivating, setDeactivating] = useState<RegionalManagerAccount | null>(null);
  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleSaved = (change: Change, manager: RegionalManagerAccount) => {
    setRegistering(false);
    setDeactivating(null);
    setNotice({ kind: 'saved', change, manager });
    refresh();
  };

  const handleRestore = async (manager: RegionalManagerAccount) => {
    setRestoringId(manager.id);
    try {
      const result = await setRegionalManagerActive(manager.id, true, actorName);
      if (result.ok) handleSaved('restoredNotice', manager);
      else setNotice({ kind: 'regionTaken', region: manager.region });
    } catch {
      setNotice({ kind: 'saveFailed' });
    }
    setRestoringId(null);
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

  const { managers, regions } = state.data;
  const active = managers.filter((m) => m.isActive);
  const deactivated = managers.filter((m) => !m.isActive);
  const awaiting = regions.filter((region) => !managers.some((m) => m.region === region));

  return (
    <div>
      {header}

      {notice?.kind === 'saved' && (
        <AuditNotice
          message={t[notice.change](notice.manager.name, notice.manager.region)}
          entry={`Audit_Logs · ${AUDIT_ACTION[notice.change]} · Users / ${notice.manager.id} · actor ${actorName} · Web`}
        />
      )}
      {notice?.kind === 'regionTaken' && <p className="error-notice" role="alert">{t.regionTaken(notice.region)}</p>}
      {notice?.kind === 'saveFailed' && <p className="error-notice" role="alert">{common.saveFailed}</p>}

      <div className="page-toolbar">
        <p>{t.counts(managers.length, active.length, deactivated.length)}</p>
        <button type="button" className="btn btn-primary" onClick={() => setRegistering(true)}>{t.register}</button>
      </div>

      <section className="card panel" aria-labelledby="managers-title">
        <h2 id="managers-title" className="panel-title">{t.tableTitle}</h2>
        <p className="panel-subtitle">{t.tableSubtitle}</p>
        {managers.length === 0 ? (
          <p className="state-message">{t.empty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="managers-title" className="table-wrapper panel-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t.name}</th>
                  <th scope="col">{t.region}</th>
                  <th scope="col">{t.phone}</th>
                  <th scope="col">{t.status}</th>
                  <th scope="col"><span className="sr-only">{t.actions}</span></th>
                </tr>
              </thead>
              <tbody>
                {[...active, ...deactivated].map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.region}</td>
                    <td className="mono">{m.phone}</td>
                    <td>
                      <span className={`badge ${m.isActive ? 'badge-active' : 'badge-deactivated'}`}>
                        {m.isActive ? t.active : t.deactivated}
                      </span>
                    </td>
                    <td>
                      {m.isActive ? (
                        <button type="button" className="btn-link" aria-label={`${t.deactivate}: ${m.name}`} onClick={() => setDeactivating(m)}>
                          {t.deactivate}
                        </button>
                      ) : (
                        <button type="button" className="btn-link" aria-label={`${t.restore}: ${m.name}`} disabled={restoringId === m.id} onClick={() => handleRestore(m)}>
                          {t.restore}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card panel" aria-labelledby="awaiting-title">
        <h2 id="awaiting-title" className="panel-title">{t.awaitingTitle}</h2>
        <p className="panel-subtitle">{awaiting.length > 0 ? t.awaitingSubtitle : t.awaitingNone}</p>
        {awaiting.length > 0 && (
          <ul className="region-pills">
            {awaiting.map((region) => <li key={region}>{region}</li>)}
          </ul>
        )}
      </section>

      {registering && (
        <RegisterManagerModal
          regions={regions}
          lang={lang}
          actorName={actorName}
          onClose={() => setRegistering(false)}
          onRegistered={(manager) => handleSaved('registered', manager)}
        />
      )}
      {deactivating && (
        <ConfirmModal
          title={t.deactivateTitle(deactivating.name)}
          subtitle={t.roleAndRegion(deactivating.region)}
          text={t.deactivateText(deactivating.region)}
          note={t.deactivateNote}
          confirmLabel={t.deactivate}
          lang={lang}
          onClose={() => setDeactivating(null)}
          onConfirm={async () => {
            await setRegionalManagerActive(deactivating.id, false, actorName);
            handleSaved('deactivatedNotice', deactivating);
          }}
        />
      )}
    </div>
  );
}
