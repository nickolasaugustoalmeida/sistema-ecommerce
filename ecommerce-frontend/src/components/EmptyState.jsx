export default function EmptyState({ title, message }) {
  return (
    <div className="empty-state">
      <div className="empty-state-mark" aria-hidden="true">+</div>
      <strong>{title}</strong>
      <span>{message}</span>
    </div>
  );
}
