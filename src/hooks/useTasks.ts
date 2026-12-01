import { useEffect, useReducer, useRef, useState } from 'react';
import { commitMigration, loadTasks, saveTasks } from '@utils';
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

  return { tasks, dispatch };
};
