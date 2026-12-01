import { useEffect, useReducer, useRef } from 'react';
import { loadTasks, saveTasks } from '@utils';
import { tasksReducer } from '@reducers/tasksReducer';

export const useTasks = () => {
  const [tasks, dispatch] = useReducer(
    tasksReducer,
    undefined,
    () => loadTasks().tasks,
  );
  const lastSavedTasks = useRef(tasks);

  useEffect(() => {
    if (lastSavedTasks.current === tasks) return;

    lastSavedTasks.current = tasks;
    saveTasks(tasks);
  }, [tasks]);

  return { tasks, dispatch };
};
