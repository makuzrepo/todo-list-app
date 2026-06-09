"use client";

import { useCallback, useState } from "react";
import { Task } from "../types/task";

let nextOrder = 0;

function createTask(text: string): Task {
  return {
    id: crypto.randomUUID(),
    text: text.trim(),
    completed: false,
    sortOrder: nextOrder++,
  };
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Add new task to the TOP of the incomplete list by giving it
  // a lower sortOrder than all existing tasks.
  const addTask = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => {
      const minOrder = prev.length > 0 ? Math.min(...prev.map((t) => t.sortOrder)) : 0;
      const newTask: Task = {
        id: crypto.randomUUID(),
        text: trimmed,
        completed: false,
        sortOrder: minOrder - 1,
      };
      return [newTask, ...prev];
    });
  }, []);

  // Update text in place — task keeps its position
  const updateTask = useCallback((id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  }, []);

  // Toggle complete / incomplete
  // When uncompleting, the task returns to its original sortOrder position
  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Incomplete tasks sorted by sortOrder (lower = closer to top)
  const incompleteTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  // Completed tasks sorted by sortOrder so they appear in a stable order
  const completedTasks = tasks
    .filter((t) => t.completed)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return {
    incompleteTasks,
    completedTasks,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
}
