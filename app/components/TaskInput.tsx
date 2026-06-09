"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";
import { Plus, Check } from "lucide-react";

interface TaskInputProps {
  editingText: string | null; // null = add mode, string = edit mode
  onAdd: (text: string) => void;
  onUpdate: (text: string) => void;
  onCancelEdit: () => void;
}

export default function TaskInput({
  editingText,
  onAdd,
  onUpdate,
  onCancelEdit,
}: TaskInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const isEditing = editingText !== null;

  // When entering edit mode, populate the input
  useEffect(() => {
    if (editingText !== null) {
      setValue(editingText);
      inputRef.current?.focus();
    } else {
      setValue("");
    }
  }, [editingText]);

  const handleConfirm = () => {
    if (!value.trim()) return;
    if (isEditing) {
      onUpdate(value.trim());
    } else {
      onAdd(value.trim());
      setValue("");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleConfirm();
    if (e.key === "Escape" && isEditing) {
      onCancelEdit();
      setValue("");
    }
  };

  return (
    <div className="task-input-row">
      <div className="task-input-wrap">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isEditing ? "Edit task..." : "Add a new task..."}
          aria-label={isEditing ? "Edit task" : "New task"}
          className={`task-input ${isEditing ? "task-input--editing" : ""}`}
          autoComplete="off"
        />
        {isEditing && (
          <button
            onClick={() => { onCancelEdit(); setValue(""); }}
            className="cancel-btn"
            aria-label="Cancel edit"
          >
            ✕
          </button>
        )}
      </div>
      <button
        onClick={handleConfirm}
        disabled={!value.trim()}
        className={`confirm-btn ${isEditing ? "confirm-btn--update" : "confirm-btn--add"}`}
        aria-label={isEditing ? "Update task" : "Add task"}
      >
        {isEditing ? (
          <><Check size={15} aria-hidden="true" /><span>Update</span></>
        ) : (
          <><Plus size={15} aria-hidden="true" /><span>Add Task</span></>
        )}
      </button>
    </div>
  );
}
