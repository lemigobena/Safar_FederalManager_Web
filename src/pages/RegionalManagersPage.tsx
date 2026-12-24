import { useState } from 'react';
import { activateRegionalManager, fetchRegionalManagers } from '../api/managers.api';
import { LoadStatus } from '../components/LoadStatus';
import { RegisterManagerModal } from '../components/RegisterManagerModal';
import { SuspendManagerModal } from '../components/SuspendManagerModal';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, RegionalManagerAccount } from '../types';

type Notice =
  | { kind: 'registered'; manager: RegionalManagerAccount; temporaryPassword: string }
  | { kind: 'suspendedNotice' | 'activatedNotice'; manager: RegionalManagerAccount }
  | { kind: 'saveFailed' };

export function RegionalManagersPage({ lang }: { lang: Language }) {
  const { managers: t, common } = TRANSLATIONS[lang];
  const { state, retry, refresh } = useLoad(fetchRegionalManagers);
  const [registering, setRegistering] = useState(false);
  const [suspending, setSuspending] = useState<RegionalManagerAccount | null>(null);
  const [activatingId, setActivatingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const handleSaved = (saved: Notice) => {
    setRegistering(false);
    setSuspending(null);
    setNotice(saved);
    refresh();
  };

  const handleActivate = async (manager: RegionalManagerAccount) => {
    setActivatingId(manager.id);
    try {
      await activateRegionalManager(manager.id);
      handleSaved({ kind: 'activatedNotice', manager });
    } catch {
      setNotice({ kind: 'saveFailed' });
    }
    setActivatingId(null);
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
  const suspended = managers.filter((m) => !m.isActive);
  const awaiting = regions.filter((region) => !active.some((m) => m.regionId === region.id));

  return (
    <div>
      {header}

      {notice?.kind === 'saveFailed' && <p className="error-notice" role="alert">{common.saveFailed}</p>}
      {notice && notice.kind !== 'saveFailed' && (
        <div className="success-notice" role="status">
          <p className="success-notice-title">{t[notice.kind](notice.manager.name, notice.manager.region)}</p>
          {notice.kind === 'registered' && (
            <p className="success-notice-detail">
              {t.temporaryPassword}: <strong className="mono">{notice.temporaryPassword}</strong> · {t.temporaryPasswordHint}
            </p>
          )}
        </div>
      )}

      <div className="page-toolbar">
        <p>{t.counts(managers.length, active.length, suspended.length)}</p>
        <button type="button" className="btn btn-primary" onClick={() => setRegistering(true)}>{t.register}</button>
      </div>

      <section className="card section-card" aria-labelledby="managers-title">
        <div className="section-card-head">
          <h2 id="managers-title" className="section-title">{t.tableTitle}</h2>
        </div>
        {managers.length === 0 ? (
          <p className="state-message">{t.empty}</p>
        ) : (
          <div tabIndex={0} role="region" aria-labelledby="managers-title" className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th scope="col">{t.name}</th>
                  <th scope="col">{t.region}</th>
                  <th scope="col">{t.phone}</th>
                  <th scope="col">{t.email}</th>
                  <th scope="col">{t.status}</th>
                  <th scope="col"><span className="sr-only">{t.actions}</span></th>
                </tr>
              </thead>
              <tbody>
                {[...active, ...suspended].map((m) => (
                  <tr key={m.id}>
                    <td>{m.name}</td>
                    <td>{m.region}</td>
                    <td className="mono">{m.phone}</td>
                    <td className="mono">{m.email}</td>
                    <td>
                      <span className={`badge ${m.isActive ? 'badge-active' : 'badge-suspended'}`}>
                        {m.isActive ? t.active : t.suspended}
                      </span>
                    </td>
                    <td>
                      {m.isActive ? (
                        <button type="button" className="btn-link" aria-label={`${t.suspend}: ${m.name}`} onClick={() => setSuspending(m)}>
                          {t.suspend}
                        </button>
                      ) : (
                        <button type="button" className="btn-link" aria-label={`${t.activate}: ${m.name}`} disabled={activatingId === m.id} onClick={() => handleActivate(m)}>
                          {t.activate}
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

      <section className="card section-card" aria-labelledby="awaiting-title">
        <div className="section-card-head">
          <h2 id="awaiting-title" className="section-title">{t.awaitingTitle}</h2>
        </div>
        <div className="section-body">
          <p className="page-subtitle">{awaiting.length > 0 ? t.awaitingSubtitle : t.awaitingNone}</p>
          {awaiting.length > 0 && (
            <ul className="region-pills">
              {awaiting.map((region) => <li key={region.id}>{region.name}</li>)}
            </ul>
          )}
        </div>
      </section>

      {registering && (
        <RegisterManagerModal
          regions={regions}
          lang={lang}
          onClose={() => setRegistering(false)}
          onRegistered={(manager, temporaryPassword) => handleSaved({ kind: 'registered', manager, temporaryPassword })}
        />
      )}
      {suspending && (
        <SuspendManagerModal
          manager={suspending}
          lang={lang}
          onClose={() => setSuspending(null)}
          onSuspended={() => handleSaved({ kind: 'suspendedNotice', manager: suspending })}
        />
      )}
    </div>
  );
}
