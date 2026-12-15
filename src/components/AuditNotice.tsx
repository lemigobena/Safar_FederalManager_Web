interface AuditNoticeProps {
  message: string;
  /** The Audit_Logs entry the change produced, shown as recorded. */
  entry: string;
}

export function AuditNotice({ message, entry }: AuditNoticeProps) {
  return (
    <div className="audit-notice" role="status">
      <p className="audit-notice-title">{message}</p>
      <p className="audit-notice-entry mono">{entry}</p>
    </div>
  );
}
