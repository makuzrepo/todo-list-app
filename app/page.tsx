"use client";

import { useState, useCallback } from "react";
import { useTasks } from "./hooks/useTasks";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import EmptyState from "./components/EmptyState";
import { Task } from "./types/task";

export default function Home() {
  const { incompleteTasks, completedTasks, addTask, updateTask, toggleTask, deleteTask } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task);
  }, []);

  const handleUpdate = useCallback((text: string) => {
    if (!editingTask) return;
    updateTask(editingTask.id, text);
    setEditingTask(null);
  }, [editingTask, updateTask]);

  const handleCancelEdit = useCallback(() => {
    setEditingTask(null);
  }, []);

  const isEmpty = incompleteTasks.length === 0 && completedTasks.length === 0;

  return (
    <div className="app-root">
      <div className="app-inner">
        {/* Header */}
        <header className="app-header">
          <div className="header-left">
            <span className="header-icon" aria-hidden="true">✓</span>
            <h1 className="app-title">Task List</h1>
          </div>
          {!isEmpty && (
            <div className="header-stats" aria-live="polite" aria-label="Task summary">
              <span className="stat-pill">
                {incompleteTasks.length} remaining
              </span>
            </div>
          )}
        </header>

        {/* Input */}
        <TaskInput
          editingText={editingTask ? editingTask.text : null}
          onAdd={addTask}
          onUpdate={handleUpdate}
          onCancelEdit={handleCancelEdit}
        />

        {/* Task lists */}
        {isEmpty ? (
          <EmptyState />
        ) : (
          <div className="lists-wrapper">
            {incompleteTasks.length > 0 && (
              <TaskList
                tasks={incompleteTasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={handleEdit}
                editingId={editingTask?.id ?? null}
              />
            )}

            {completedTasks.length > 0 && (
              <>
                <div className="divider" aria-hidden="true" />
                <TaskList
                  tasks={completedTasks}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onEdit={handleEdit}
                  editingId={editingTask?.id ?? null}
                  label={`Complete (${completedTasks.length})`}
                  variant="completed"
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
