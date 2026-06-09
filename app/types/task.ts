export interface Task {
  id: string;
  text: string;
  completed: boolean;
  // sortOrder tracks the task's position among incomplete tasks.
  // When a task is completed and later uncompleted, it returns to
  // its original relative position using this value.
  sortOrder: number;
}
