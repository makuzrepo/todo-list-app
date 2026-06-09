"use client";

export default function EmptyState() {
  return (
    <div className="empty-state" role="status">
      <span className="empty-icon" aria-hidden="true">📋</span>
      <p className="empty-title">No tasks yet</p>
      <p className="empty-sub">Add your first task above to get started</p>
    </div>
  );
}
