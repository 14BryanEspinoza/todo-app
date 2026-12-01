import type { Task } from '@models';

const formatOffsetDate = (offsetDays: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);

  return date.toISOString().slice(0, 10);
};

export const createSampleTasks = (): Task[] => {
  const now = new Date().toISOString();

  return [
    {
      id: crypto.randomUUID(),
      title: 'Revisar diseño y flujo en Vercel',
      completed: false,
      createdAt: now,
      priority: 'high',
      dueDate: formatOffsetDate(1),
    },
    {
      id: crypto.randomUUID(),
      title: 'Entregar informe semanal pendiente',
      completed: false,
      createdAt: now,
      priority: 'high',
      dueDate: formatOffsetDate(-2),
    },
    {
      id: crypto.randomUUID(),
      title: 'Organizar prioridades de la semana',
      completed: false,
      createdAt: now,
      priority: 'medium',
      dueDate: formatOffsetDate(4),
    },
    {
      id: crypto.randomUUID(),
      title: 'Explorar filtros y tema claro/oscuro',
      completed: true,
      createdAt: now,
      priority: 'low',
    },
  ];
};
