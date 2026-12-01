import { useEffect, useReducer, useRef, useState } from 'react';
import {
  STORAGE_KEY,
  commitMigration,
  loadTasks,
  parseStoredTasks,
  saveTasks,
} from '@utils';
import { tasksReducer } from '@reducers/tasksReducer';

export const useTasks = () => {
  const [initial] = useState(loadTasks);
  const [tasks, dispatch] = useReducer(tasksReducer, initial.tasks);
  const lastSavedTasks = useRef(tasks);
  const migrationCommitted = useRef(false);

  useEffect(() => {
    if (migrationCommitted.current || !initial.pendingMigration) return;

    migrationCommitted.current = true;
    commitMigration(initial.pendingMigration);
  }, [initial.pendingMigration]);

  useEffect(() => {
    if (lastSavedTasks.current === tasks) return;

    lastSavedTasks.current = tasks;
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;

      const next = event.newValue ? parseStoredTasks(event.newValue) : [];

      if (!next) return;

      lastSavedTasks.current = next;
      dispatch({ type: 'task/replace', tasks: next });
    };

    window.addEventListener('storage', handleStorage);

    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return { tasks, dispatch };
};
