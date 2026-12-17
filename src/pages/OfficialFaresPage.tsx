import { useState } from 'react';
import { fetchOfficialRoutes } from '../api/fares.api';
import { AuditNotice } from '../components/AuditNotice';
import { EditFareModal } from '../components/EditFareModal';
import { LoadStatus } from '../components/LoadStatus';
import { useLoad } from '../hooks/useLoad';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, OfficialRoute } from '../types';
import { formatEtb } from '../utils/format';

interface OfficialFaresPageProps {
  lang: Language;
  actorName: string;
}

export function OfficialFaresPage({ lang, actorName }: OfficialFaresPageProps) {
  const t = TRANSLATIONS[lang].fares;
  const { state, retry, refresh } = useLoad(fetchOfficialRoutes);
  const [editing, setEditing] = useState<OfficialRoute | null>(null);
  /** The route as it was before the last saved change, plus its new fare. */
  const [saved, setSaved] = useState<{ before: OfficialRoute; newFareEtb: number } | null>(null);

  const handleSaved = (before: OfficialRoute, newFareEtb: number) => {
    setEditing(null);
    setSaved({ before, newFareEtb });
    refresh();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="page-subtitle">{t.subtitle}</p>
        </div>
      </div>

      {saved ? (
        <AuditNotice
          message={t.updated(`${saved.before.origin} – ${saved.before.destination}`)}
          entry={`Audit_Logs · UPDATE · Routes / ${saved.before.id} · ${formatEtb(saved.before.officialFareEtb)} → ${formatEtb(saved.newFareEtb)} ETB · actor ${actorName} · Web`}
        />
      ) : (
        <p className="info-banner">{t.banner}</p>
      )}

      {state.phase === 'ready' ? (
        <section className="card panel" aria-labelledby="fares-title">
          <h2 id="fares-title" className="panel-title">{t.tableTitle}</h2>
          <p className="panel-subtitle">{t.tableSubtitle}</p>
          {state.data.length === 0 ? (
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
                    <th scope="col"><span className="sr-only">{t.actions}</span></th>
                  </tr>
                </thead>
                <tbody>
                  {state.data.map((r) => (
                    <tr key={r.id}>
                      <td>{r.origin} – {r.destination}</td>
                      <td className="mono">{r.stops}</td>
                      <td className="mono">{formatEtb(r.officialFareEtb)} ETB</td>
                      <td className="mono">{r.lastChanged}</td>
                      <td>{r.changedBy}</td>
                      <td>
                        <button type="button" className="btn-link" aria-label={`${t.edit}: ${r.origin} – ${r.destination}`} onClick={() => setEditing(r)}>
                          {t.edit}
                        </button>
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

      {editing && (
        <EditFareModal
          route={editing}
          lang={lang}
          actorName={actorName}
          onClose={() => setEditing(null)}
          onSaved={(newFareEtb) => handleSaved(editing, newFareEtb)}
        />
      )}
    </div>
  );
}
