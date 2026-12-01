import type { Task, TaskId } from '@models';

export type TaskAction =
  | { type: 'task/add'; title: string }
  | { type: 'task/toggle'; id: TaskId }
  | { type: 'task/remove'; id: TaskId };

export const tasksReducer = (state: Task[], action: TaskAction): Task[] => {
  switch (action.type) {
    case 'task/add':
      return [
        {
          id: crypto.randomUUID(),
          title: action.title,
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

    default:
      return state;
  }
};
