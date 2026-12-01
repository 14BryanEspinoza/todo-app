import type { Task } from '@models';

export const isOverdue = (task: Task): boolean => {
  if (!task.dueDate || task.completed) return false;

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  return new Date(`${task.dueDate}T00:00:00`) < startOfToday;
};
