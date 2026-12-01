import { beforeEach, describe, expect, it } from 'vitest';
import type { Task } from '@models';
import { loadTasks, saveTasks } from './storageTasks';

const STORAGE_KEY = 'todo-app/tasks:v1';

const task: Task = {
  id: 'task-1',
  title: 'Comprar pan',
  completed: false,
  createdAt: '2026-01-01T00:00:00.000Z',
};

describe('storageTasks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns an empty list when nothing is stored', () => {
    expect(loadTasks()).toEqual([]);
  });

  it('round-trips tasks', () => {
    saveTasks([task]);

    expect(loadTasks()).toEqual([task]);
  });

  it('returns an empty list for corrupted JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');

    expect(loadTasks()).toEqual([]);
  });

  it('returns an empty list for a payload that does not match the schema', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ id: 1 }]));

    expect(loadTasks()).toEqual([]);
  });
});
