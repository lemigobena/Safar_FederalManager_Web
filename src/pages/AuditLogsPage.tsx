import type { AuditEntry } from '../types';

export function AuditLogsPage({ logs }: { logs: AuditEntry[] }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Immutable Audit Trail</h1>
          <p className="page-subtitle">Append-only record of fare updates, approvals, and system flags</p>
        </div>
      </div>
      <div tabIndex={0} role="region" aria-labelledby="aud-cap" className="table-wrapper">
        <table>
          <caption id="aud-cap" style={{ textAlign: 'left', padding: '12px 14px', fontWeight: 700 }}>Audit_Logs</caption>
          <thead><tr><th>Log ID</th><th>Entity</th><th>Action</th><th>Actor</th><th>Channel</th><th>Timestamp</th></tr></thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="mono">#{l.id}</td>
                <td>{l.entityType} <span className="mono">({l.entityId})</span></td>
                <td className="mono">{l.action}</td>
                <td>{l.actorRole}</td>
                <td>{l.channel}</td>
                <td className="mono">{l.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
