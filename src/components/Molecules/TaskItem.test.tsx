import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Task } from '@models';
import { TaskItem } from './TaskItem';

const task: Task = {
  id: 'task-1',
  title: 'Comprar pan',
  completed: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  priority: 'medium',
};

const setup = (overrides: Partial<Task> = {}) => {
  const onToggle = vi.fn();
  const onRemove = vi.fn();
  const onEdit = vi.fn();

  render(
    <TaskItem
      task={{ ...task, ...overrides }}
      onToggle={onToggle}
      onRemove={onRemove}
      onEdit={onEdit}
    />,
  );

  return { onToggle, onRemove, onEdit };
};

describe('TaskItem', () => {
  it('shows the priority label', () => {
    setup();

    expect(screen.getByText('Media')).toBeInTheDocument();
  });

  it('shows the due date', () => {
    setup({ dueDate: '2026-12-05' });

    expect(screen.getByText(/dic/i)).toBeInTheDocument();
  });

  it('saves the edited title on Enter', async () => {
    const { onEdit } = setup();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Comprar pan' }));

    const input = screen.getByRole('textbox', { name: /editar tarea/i });

    await user.clear(input);
    await user.type(input, 'Comprar pan integral{Enter}');

    expect(onEdit).toHaveBeenCalledWith('task-1', 'Comprar pan integral');
  });

  it('cancels on Escape', async () => {
    const { onEdit } = setup();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Comprar pan' }));

    const input = screen.getByRole('textbox', { name: /editar tarea/i });

    await user.clear(input);
    await user.type(input, 'Otro titulo{Escape}');

    expect(onEdit).not.toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: 'Comprar pan' }),
    ).toBeInTheDocument();
  });

  it('shows an error and does not save an invalid title on Enter', async () => {
    const { onEdit } = setup();
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Comprar pan' }));

    const input = screen.getByRole('textbox', { name: /editar tarea/i });

    await user.clear(input);
    await user.type(input, 'abc{Enter}');

    expect(onEdit).not.toHaveBeenCalled();
    expect(screen.getByText(/mas de 4 caracteres/i)).toBeInTheDocument();
  });
});
