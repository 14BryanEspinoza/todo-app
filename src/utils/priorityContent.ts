import type { TaskPriority } from '@models';

interface PriorityItem {
  id: TaskPriority;
  label: string;
}

export const priorityContent: PriorityItem[] = [
  { id: 'low', label: 'Baja' },
  { id: 'medium', label: 'Media' },
  { id: 'high', label: 'Alta' },
];

export const priorityLabel = (priority: TaskPriority) =>
  priorityContent.find((item) => item.id === priority)?.label ?? priority;
