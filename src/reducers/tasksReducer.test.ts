import { describe, expect, it } from 'vitest';
import type { Task } from '@models';
import { tasksReducer } from './tasksReducer';

const task = (overrides: Partial<Task> = {}): Task => ({
  id: 'task-1',
  title: 'Comprar pan',
  completed: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  priority: 'medium',
  ...overrides,
});

describe('tasksReducer', () => {
  it('adds a task at the front', () => {
    const next = tasksReducer([task()], {
      type: 'task/add',
      input: { title: 'Nueva tarea', priority: 'medium' },
    });

    expect(next).toHaveLength(2);
    expect(next[0]?.title).toBe('Nueva tarea');
    expect(next[0]?.completed).toBe(false);
    expect(next[0]?.id).toBeTypeOf('string');
  });

  it('toggles a task by id', () => {
    const next = tasksReducer([task()], { type: 'task/toggle', id: 'task-1' });

    expect(next[0]?.completed).toBe(true);
  });

  it('removes a task by id', () => {
    const next = tasksReducer([task()], { type: 'task/remove', id: 'task-1' });

    expect(next).toHaveLength(0);
  });

  it('updates a task title', () => {
    const next = tasksReducer([task()], {
      type: 'task/update',
      id: 'task-1',
      title: 'Comprar pan integral',
    });

    expect(next[0]?.title).toBe('Comprar pan integral');
  });

  it('clears only completed tasks', () => {
    const next = tasksReducer(
      [task({ id: 'a', completed: true }), task({ id: 'b' })],
      { type: 'task/clear-completed' },
    );

    expect(next).toHaveLength(1);
    expect(next[0]?.id).toBe('b');
  });

  it('restores a removed task at its previous index', () => {
    const next = tasksReducer([task({ id: 'a' }), task({ id: 'c' })], {
      type: 'task/restore',
      task: task({ id: 'b' }),
      index: 1,
    });

    expect(next.map((item) => item.id)).toEqual(['a', 'b', 'c']);
  });

  it('does not restore a task that already exists', () => {
    const state = [task({ id: 'a' })];

    const next = tasksReducer(state, {
      type: 'task/restore',
      task: task({ id: 'a' }),
      index: 0,
    });

    expect(next).toBe(state);
  });
});
