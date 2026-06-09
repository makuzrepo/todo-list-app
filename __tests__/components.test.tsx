import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import TaskItem from "../app/components/TaskItem";
import TaskInput from "../app/components/TaskInput";
import TaskList from "../app/components/TaskList";
import EmptyState from "../app/components/EmptyState";
import { Task } from "../app/types/task";

// ── Fixtures ──────────────────────────────────────────────

const mockTask: Task = {
  id: "1",
  text: "Buy groceries",
  completed: false,
  sortOrder: 0,
};

const completedTask: Task = {
  id: "2",
  text: "Clean house",
  completed: true,
  sortOrder: 1,
};

// ── TaskItem ──────────────────────────────────────────────

describe("TaskItem", () => {
  const defaultProps = {
    task: mockTask,
    onToggle: jest.fn(),
    onDelete: jest.fn(),
    onEdit: jest.fn(),
    isBeingEdited: false,
  };

  beforeEach(() => jest.clearAllMocks());

  it("renders the task text", () => {
    render(<TaskItem {...defaultProps} />);
    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
  });

  it("calls onToggle when checkbox is clicked", () => {
    render(<TaskItem {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: /mark as complete/i }));
    expect(defaultProps.onToggle).toHaveBeenCalledWith("1");
  });

  it("calls onDelete when delete button is clicked", () => {
    render(<TaskItem {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: /delete task/i }));
    expect(defaultProps.onDelete).toHaveBeenCalledWith("1");
  });

  it("calls onEdit when edit button is clicked", () => {
    render(<TaskItem {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: /edit task/i }));
    expect(defaultProps.onEdit).toHaveBeenCalledWith(mockTask);
  });

  it("shows mark-as-incomplete label when task is completed", () => {
    render(<TaskItem {...defaultProps} task={completedTask} />);
    expect(screen.getByRole("button", { name: /mark as incomplete/i })).toBeInTheDocument();
  });

  it("does not show edit button for completed tasks", () => {
    render(<TaskItem {...defaultProps} task={completedTask} />);
    expect(screen.queryByRole("button", { name: /edit task/i })).not.toBeInTheDocument();
  });

  it("applies editing class when isBeingEdited is true", () => {
    const { container } = render(<TaskItem {...defaultProps} isBeingEdited={true} />);
    expect(container.querySelector(".task-item--editing")).toBeInTheDocument();
  });
});

// ── TaskInput ─────────────────────────────────────────────

describe("TaskInput", () => {
  const defaultProps = {
    editingText: null,
    onAdd: jest.fn(),
    onUpdate: jest.fn(),
    onCancelEdit: jest.fn(),
  };

  beforeEach(() => jest.clearAllMocks());

  it("renders in add mode with correct placeholder", () => {
    render(<TaskInput {...defaultProps} />);
    expect(screen.getByPlaceholderText(/add a new task/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add task/i })).toBeInTheDocument();
  });

  it("renders in edit mode with task text populated", () => {
    render(<TaskInput {...defaultProps} editingText="Existing task" />);
    expect(screen.getByDisplayValue("Existing task")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /update task/i })).toBeInTheDocument();
  });

  it("calls onAdd with trimmed text on button click", async () => {
    render(<TaskInput {...defaultProps} />);
    await userEvent.type(screen.getByRole("textbox"), "  New task  ");
    fireEvent.click(screen.getByRole("button", { name: /add task/i }));
    expect(defaultProps.onAdd).toHaveBeenCalledWith("New task");
  });

  it("calls onAdd on Enter key press", async () => {
    render(<TaskInput {...defaultProps} />);
    await userEvent.type(screen.getByRole("textbox"), "Task via enter{Enter}");
    expect(defaultProps.onAdd).toHaveBeenCalledWith("Task via enter");
  });

  it("does not call onAdd when input is empty", () => {
    render(<TaskInput {...defaultProps} />);
    fireEvent.click(screen.getByRole("button", { name: /add task/i }));
    expect(defaultProps.onAdd).not.toHaveBeenCalled();
  });

  it("calls onUpdate in edit mode", async () => {
    render(<TaskInput {...defaultProps} editingText="Old text" />);
    const input = screen.getByDisplayValue("Old text");
    await userEvent.clear(input);
    await userEvent.type(input, "New text");
    fireEvent.click(screen.getByRole("button", { name: /update task/i }));
    expect(defaultProps.onUpdate).toHaveBeenCalledWith("New text");
  });

  it("calls onCancelEdit when cancel button is clicked", () => {
    render(<TaskInput {...defaultProps} editingText="Something" />);
    fireEvent.click(screen.getByRole("button", { name: /cancel edit/i }));
    expect(defaultProps.onCancelEdit).toHaveBeenCalled();
  });
});

// ── TaskList ──────────────────────────────────────────────

describe("TaskList", () => {
  const tasks: Task[] = [
    { id: "1", text: "Task One", completed: false, sortOrder: 0 },
    { id: "2", text: "Task Two", completed: false, sortOrder: 1 },
  ];

  const defaultProps = {
    tasks,
    onToggle: jest.fn(),
    onDelete: jest.fn(),
    onEdit: jest.fn(),
    editingId: null,
  };

  it("renders all tasks", () => {
    render(<TaskList {...defaultProps} />);
    expect(screen.getByText("Task One")).toBeInTheDocument();
    expect(screen.getByText("Task Two")).toBeInTheDocument();
  });

  it("shows section label when provided", () => {
    render(<TaskList {...defaultProps} label="Complete (2)" />);
    expect(screen.getByText("Complete (2)")).toBeInTheDocument();
  });

  it("shows empty message when tasks array is empty", () => {
    render(<TaskList {...defaultProps} tasks={[]} emptyMessage="Nothing here" />);
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });
});

// ── EmptyState ────────────────────────────────────────────

describe("EmptyState", () => {
  it("renders empty state content", () => {
    render(<EmptyState />);
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
    expect(screen.getByText(/add your first task/i)).toBeInTheDocument();
  });

  it("has a status role for accessibility", () => {
    render(<EmptyState />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});
