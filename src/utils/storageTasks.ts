import { storedTasksSchema, storedTasksSchemaV1, type Task } from '@models';

const STORAGE_KEY = 'todo-app/tasks:v2';
const LEGACY_STORAGE_KEY = 'todo-app/tasks:v1';

const migrateLegacyTasks = (): Task[] => {
  const raw = localStorage.getItem(LEGACY_STORAGE_KEY);

  if (!raw) return [];

  const parsed: unknown = JSON.parse(raw);
  const result = storedTasksSchemaV1.safeParse(parsed);

  if (!result.success) return [];

  const migrated = result.data.map((task) => ({
    ...task,
    priority: 'medium' as const,
  }));

  saveTasks(migrated);
  localStorage.removeItem(LEGACY_STORAGE_KEY);

  return migrated;
};

export const loadTasks = (): Task[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const result = storedTasksSchema.safeParse(parsed);

      return result.success ? result.data : [];
    }

    return migrateLegacyTasks();
  } catch {
    return [];
  }
};

export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.warn('No se pudieron guardar las tareas', e);
  }
};
