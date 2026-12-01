import type { Task } from '@models';

export interface TaskCounts {
  total: number;
  completed: number;
  pending: number;
}

export const countTasks = (tasks: Task[]): TaskCounts => {
  const completed = tasks.filter((task) => task.completed).length;

  return {
    total: tasks.length,
    completed,
    pending: tasks.length - completed,
  };
};
