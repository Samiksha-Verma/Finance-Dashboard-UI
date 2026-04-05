export default function EmptyState({ icon = '📭', title = 'No data found', subtitle = '' }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">{icon}</span>
      <p className="empty-title">{title}</p>
      {subtitle && <p className="empty-sub">{subtitle}</p>}
    </div>
  );
}
