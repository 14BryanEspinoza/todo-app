import type { NewTaskInput, Task, TaskId } from '@models';

export type TaskAction =
  | { type: 'task/add'; input: NewTaskInput }
  | { type: 'task/toggle'; id: TaskId }
  | { type: 'task/remove'; id: TaskId }
  | { type: 'task/update'; id: TaskId; input: NewTaskInput }
  | { type: 'task/clear-completed' }
  | { type: 'task/restore'; entries: { task: Task; index: number }[] };

export const tasksReducer = (state: Task[], action: TaskAction): Task[] => {
  switch (action.type) {
    case 'task/add':
      return [
        {
          id: crypto.randomUUID(),
          ...action.input,
          completed: false,
          createdAt: new Date().toISOString(),
        },
        ...state,
      ];

    case 'task/toggle':
      return state.map((task) =>
        task.id === action.id ? { ...task, completed: !task.completed } : task,
      );

    case 'task/remove':
      return state.filter((task) => task.id !== action.id);

    case 'task/update':
      return state.map((task) =>
        task.id === action.id
          ? {
              ...task,
              title: action.input.title,
              priority: action.input.priority,
              dueDate: action.input.dueDate,
            }
          : task,
      );

    case 'task/clear-completed':
      return state.filter((task) => !task.completed);

    case 'task/restore': {
      const existing = new Set(state.map((task) => task.id));
      const next = [...state];
      let added = false;

      for (const entry of [...action.entries].sort(
        (a, b) => a.index - b.index,
      )) {
        if (existing.has(entry.task.id)) continue;

        next.splice(Math.min(entry.index, next.length), 0, entry.task);
        existing.add(entry.task.id);
        added = true;
      }

      return added ? next : state;
    }

    default:
      return state;
  }
};
