import type { Task, TaskPriority, TaskSort } from '@models';

const priorityWeight: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const sortTasks = (tasks: Task[], sort: TaskSort): Task[] => {
  if (sort === 'recent') return tasks;

  return tasks.toSorted((a, b) => {
    if (sort === 'priority') {
      return priorityWeight[a.priority] - priorityWeight[b.priority];
    }

    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;

    return a.dueDate.localeCompare(b.dueDate);
  });
};
