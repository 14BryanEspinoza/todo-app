import { storedTasksSchema, storedTasksSchemaV1, type Task } from '@models';

export const STORAGE_KEY = 'todo-app/tasks:v2';
const LEGACY_STORAGE_KEY = 'todo-app/tasks:v1';

export const parseStoredTasks = (raw: string): Task[] | null => {
  try {
    const parsed: unknown = JSON.parse(raw);
    const result = storedTasksSchema.safeParse(parsed);

    return result.success ? result.data : null;
  } catch {
    return null;
  }
};

export interface LoadedTasks {
  tasks: Task[];
  pendingMigration: Task[] | null;
}

const readLegacyTasks = (): Task[] | null => {
  const raw = localStorage.getItem(LEGACY_STORAGE_KEY);

  if (!raw) return null;

  const parsed: unknown = JSON.parse(raw);
  const result = storedTasksSchemaV1.safeParse(parsed);

  if (!result.success) return null;

  return result.data.map((task) => ({
    ...task,
    priority: 'medium' as const,
  }));
};

export const loadTasks = (): LoadedTasks => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw) {
      return {
        tasks: parseStoredTasks(raw) ?? [],
        pendingMigration: null,
      };
    }

    const migrated = readLegacyTasks();

    return migrated
      ? { tasks: migrated, pendingMigration: migrated }
      : { tasks: [], pendingMigration: null };
  } catch {
    return { tasks: [], pendingMigration: null };
  }
};

export const saveTasks = (tasks: Task[]): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

    return true;
  } catch (e) {
    console.warn('No se pudieron guardar las tareas', e);

    return false;
  }
};

export const commitMigration = (migrated: Task[]): boolean => {
  if (!saveTasks(migrated)) return false;

  localStorage.removeItem(LEGACY_STORAGE_KEY);

  return true;
};
