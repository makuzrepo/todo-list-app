"use client";

import { Task } from "../types/task";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  editingId: string | null;
  label?: string;
  emptyMessage?: string;
  variant?: "default" | "completed";
}

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  editingId,
  label,
  emptyMessage,
  variant = "default",
}: TaskListProps) {
  return (
    <section
      className={`task-section task-section--${variant}`}
      aria-label={label}
    >
      {label && (
        <div className="section-header">
          <span className="section-label">{label}</span>
          {tasks.length > 0 && (
            <span className="section-count">{tasks.length}</span>
          )}
        </div>
      )}

      {tasks.length === 0 && emptyMessage ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <ul className="task-list" role="list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
              isBeingEdited={editingId === task.id}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
