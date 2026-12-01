import { beforeEach, describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useTasks } from './useTasks';

const STORAGE_KEY = 'todo-app/tasks:v2';

describe('useTasks', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('does not overwrite a corrupted payload on mount', () => {
    localStorage.setItem(STORAGE_KEY, '{not json');

    renderHook(() => useTasks());

    expect(localStorage.getItem(STORAGE_KEY)).toBe('{not json');
  });

  it('persists after a dispatch', () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.dispatch({
        type: 'task/add',
        input: { title: 'Comprar pan', priority: 'medium' },
      });
    });

    const stored: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]',
    );

    expect(stored).toHaveLength(1);
  });
});
