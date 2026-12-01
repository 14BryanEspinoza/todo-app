import { useEffect, useReducer, useRef } from 'react';
import { loadTasks, saveTasks } from '@utils';
import { tasksReducer } from '@/reducers/tasksReducer';

/**
 * Owns the task list and keeps it in sync with localStorage.
 *
 * The first effect run is skipped by reference: `useRef(tasks)` captures the
 * exact array returned by the lazy initializer, so a fresh mount never writes
 * back. Without this guard, a corrupted payload that `loadTasks` rejects would
 * be overwritten with `[]` on mount, destroying the user's data.
 */
export const useTasks = () => {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadTasks);
  const lastSavedTasks = useRef(tasks);

  useEffect(() => {
    if (lastSavedTasks.current === tasks) return;

    lastSavedTasks.current = tasks;
    saveTasks(tasks);
  }, [tasks]);

  return { tasks, dispatch };
};
