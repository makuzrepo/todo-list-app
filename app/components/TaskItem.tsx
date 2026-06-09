"use client";

import { Task } from "../types/task";
import { Trash2, Pencil } from "lucide-react";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  isBeingEdited: boolean;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  onEdit,
  isBeingEdited,
}: TaskItemProps) {
  return (
    <li
      className={`task-item ${task.completed ? "task-item--completed" : ""} ${isBeingEdited ? "task-item--editing" : ""}`}
      aria-label={`Task: ${task.text}${task.completed ? ", completed" : ""}`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`task-check ${task.completed ? "task-check--done" : ""}`}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        aria-pressed={task.completed}
      >
        {task.completed && (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
            <path d="M1 4L4 7.5L10 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Text */}
      <span className="task-text">{task.text}</span>

      {/* Actions */}
      <div className="task-actions">
        {!task.completed && (
          <button
            onClick={() => onEdit(task)}
            className="action-btn action-btn--edit"
            aria-label={`Edit task: ${task.text}`}
            disabled={isBeingEdited}
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
        )}
        <button
          onClick={() => onDelete(task.id)}
          className="action-btn action-btn--delete"
          aria-label={`Delete task: ${task.text}`}
        >
          <Trash2 size={14} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
