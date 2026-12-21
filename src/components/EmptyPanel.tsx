export function EmptyPanel({ title, text }: { title: string; text: string }) {
  return (
    <div className="card empty-panel" role="status">
      <span className="empty-mark" aria-hidden="true" />
      <h2 className="panel-title">{title}</h2>
      <p>{text}</p>
    </div>
  );
}
