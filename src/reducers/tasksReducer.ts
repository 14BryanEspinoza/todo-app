import type { NewTaskInput, Task, TaskId } from '@models';

export type TaskAction =
  | { type: 'task/add'; input: NewTaskInput }
  | { type: 'task/toggle'; id: TaskId }
  | { type: 'task/remove'; id: TaskId }
  | { type: 'task/update'; id: TaskId; input: NewTaskInput }
  | { type: 'task/clear-completed' }
  | { type: 'task/restore'; task: Task; index: number };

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
      if (state.some((task) => task.id === action.task.id)) return state;

      const next = [...state];
      next.splice(Math.min(action.index, next.length), 0, action.task);

      return next;
    }

    default:
      return state;
  }
};
