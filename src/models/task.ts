export type TaskId = string;

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  readonly id: TaskId;
  title: string;
  completed: boolean;
  readonly createdAt: string;
  priority: TaskPriority;
  dueDate?: string;
}

export interface NewTaskInput {
  title: string;
  priority: TaskPriority;
  dueDate?: string;
}

export type TaskFilter = 'all' | 'active' | 'completed' | 'overdue';

export type TaskSort = 'recent' | 'priority' | 'dueDate';
