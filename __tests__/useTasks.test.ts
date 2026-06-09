import { renderHook, act } from "@testing-library/react";
import { useTasks } from "../app/hooks/useTasks";

describe("useTasks", () => {
  it("starts with empty lists", () => {
    const { result } = renderHook(() => useTasks());
    expect(result.current.incompleteTasks).toHaveLength(0);
    expect(result.current.completedTasks).toHaveLength(0);
  });

  it("adds a task to the incomplete list", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("Buy milk"); });
    expect(result.current.incompleteTasks).toHaveLength(1);
    expect(result.current.incompleteTasks[0].text).toBe("Buy milk");
    expect(result.current.incompleteTasks[0].completed).toBe(false);
  });

  it("trims whitespace from added tasks", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("  Trimmed task  "); });
    expect(result.current.incompleteTasks[0].text).toBe("Trimmed task");
  });

  it("ignores empty or whitespace-only task additions", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("   "); });
    expect(result.current.incompleteTasks).toHaveLength(0);
  });

  it("adds new tasks to the top of the list", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("First"); });
    act(() => { result.current.addTask("Second"); });
    act(() => { result.current.addTask("Third"); });
    expect(result.current.incompleteTasks[0].text).toBe("Third");
    expect(result.current.incompleteTasks[1].text).toBe("Second");
    expect(result.current.incompleteTasks[2].text).toBe("First");
  });

  it("toggles a task to completed", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("Do laundry"); });
    const id = result.current.incompleteTasks[0].id;
    act(() => { result.current.toggleTask(id); });
    expect(result.current.completedTasks).toHaveLength(1);
    expect(result.current.incompleteTasks).toHaveLength(0);
  });

  it("toggles a completed task back to incomplete", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("Do laundry"); });
    const id = result.current.incompleteTasks[0].id;
    act(() => { result.current.toggleTask(id); });
    act(() => { result.current.toggleTask(id); });
    expect(result.current.incompleteTasks).toHaveLength(1);
    expect(result.current.completedTasks).toHaveLength(0);
  });

  it("restores uncompleted task to its original position", () => {
    const { result } = renderHook(() => useTasks());
    // Add Oranges, Lemons, Apples (Apples on top, Oranges at bottom)
    act(() => { result.current.addTask("Oranges"); });
    act(() => { result.current.addTask("Lemons"); });
    act(() => { result.current.addTask("Apples"); });

    // List should be: Apples(0), Lemons(1), Oranges(2)
    const lemonsId = result.current.incompleteTasks.find(t => t.text === "Lemons")!.id;

    // Complete Lemons → list: Apples, Oranges
    act(() => { result.current.toggleTask(lemonsId); });
    expect(result.current.incompleteTasks.map(t => t.text)).toEqual(["Apples", "Oranges"]);

    // Add Bananas → list: Bananas, Apples, Oranges
    act(() => { result.current.addTask("Bananas"); });
    expect(result.current.incompleteTasks.map(t => t.text)).toEqual(["Bananas", "Apples", "Oranges"]);

    // Uncomplete Lemons → should restore between Oranges and Apples
    act(() => { result.current.toggleTask(lemonsId); });
    const texts = result.current.incompleteTasks.map(t => t.text);
    expect(texts).toEqual(["Bananas", "Apples", "Lemons", "Oranges"]);
  });

  it("updates task text in place", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("Old text"); });
    act(() => { result.current.addTask("Other task"); });
    const id = result.current.incompleteTasks.find(t => t.text === "Old text")!.id;
    const originalIndex = result.current.incompleteTasks.findIndex(t => t.id === id);

    act(() => { result.current.updateTask(id, "New text"); });

    const updatedIndex = result.current.incompleteTasks.findIndex(t => t.id === id);
    expect(result.current.incompleteTasks[updatedIndex].text).toBe("New text");
    expect(updatedIndex).toBe(originalIndex);
  });

  it("deletes a task", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("To delete"); });
    const id = result.current.incompleteTasks[0].id;
    act(() => { result.current.deleteTask(id); });
    expect(result.current.incompleteTasks).toHaveLength(0);
  });

  it("deletes a completed task", () => {
    const { result } = renderHook(() => useTasks());
    act(() => { result.current.addTask("Complete me"); });
    const id = result.current.incompleteTasks[0].id;
    act(() => { result.current.toggleTask(id); });
    act(() => { result.current.deleteTask(id); });
    expect(result.current.completedTasks).toHaveLength(0);
  });
});
