import { useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import { taskSchema, type Task, type TaskId, type TaskPriority } from '@models';
import { dateDue, priorityLabel } from '@utils';
import { GrTrash } from 'react-icons/gr';
import {
  MdOutlineCheckBox,
  MdOutlineCheckBoxOutlineBlank,
} from 'react-icons/md';
import { Button } from '@components/Atoms';

interface Props {
  task: Task;
  onToggle: (id: TaskId) => void;
  onRemove: (id: TaskId) => void;
  onEdit: (id: TaskId, title: string) => void;
}

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-success/15 text-success',
  medium: 'bg-warning/15 text-warning',
  high: 'bg-danger/15 text-danger',
};

export const TaskItem = ({ task, onToggle, onRemove, onEdit }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const [error, setError] = useState<string | null>(null);
  const skipBlurRef = useRef(false);

  const dueDate = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const isOverdue = Boolean(
    dueDate && !task.completed && dueDate < startOfToday,
  );

  const startEditing = () => {
    setDraft(task.title);
    setError(null);
    skipBlurRef.current = false;
    setIsEditing(true);
  };

  const stopEditing = () => {
    setIsEditing(false);
    setError(null);
  };

  const commit = () => {
    const result = taskSchema.safeParse({ title: draft });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Tarea invalida');

      return false;
    }

    onEdit(task.id, result.data.title);
    stopEditing();

    return true;
  };

  const cancel = () => {
    setDraft(task.title);
    stopEditing();
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (error) setError(null);

    setDraft(event.target.value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      skipBlurRef.current = true;

      if (!commit()) skipBlurRef.current = false;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      skipBlurRef.current = true;
      cancel();
    }
  };

  const onBlur = () => {
    if (skipBlurRef.current) {
      skipBlurRef.current = false;

      return;
    }

    if (!commit()) cancel();
  };

  return (
    <li className="flex w-full items-center gap-4 border-b border-border p-4 text-sm">
      <label className="flex cursor-pointer items-center select-none">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={
            task.completed ? 'Marcar como pendiente' : 'Marcar como completada'
          }
          className="sr-only"
        />

        {task.completed ? (
          <MdOutlineCheckBox className="size-5 text-text-muted" />
        ) : (
          <MdOutlineCheckBoxOutlineBlank className="size-5 text-text" />
        )}
      </label>

      {isEditing ? (
        <div className="flex-1">
          <input
            value={draft}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
            autoFocus
            aria-label={`Editar tarea: ${task.title}`}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `task-edit-error-${task.id}` : undefined}
            className="w-full rounded-md border border-border bg-bg/80 px-2 py-1 text-sm text-text"
          />

          {error && (
            <p
              id={`task-edit-error-${task.id}`}
              className="mt-1 text-xs text-danger"
            >
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <button
            type="button"
            onClick={startEditing}
            title="Editar tarea"
            className={`min-w-0 truncate text-left ${
              task.completed ? 'text-text-muted line-through' : 'text-text'
            }`}
          >
            {task.title}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${priorityStyles[task.priority]}`}
            >
              {priorityLabel(task.priority)}
            </span>

            {dueDate && (
              <span
                className={`text-xs ${
                  isOverdue ? 'text-danger' : 'text-text-muted'
                }`}
              >
                {dateDue({ date: dueDate })}
              </span>
            )}
          </div>
        </div>
      )}

      <Button
        onClick={() => onRemove(task.id)}
        aria-label={`Eliminar tarea: ${task.title}`}
        title="Eliminar tarea"
      >
        <GrTrash className="size-5" />
      </Button>
    </li>
  );
};
