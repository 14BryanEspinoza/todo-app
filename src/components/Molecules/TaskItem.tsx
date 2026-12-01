import {
  memo,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import {
  taskSchema,
  type NewTaskInput,
  type Task,
  type TaskId,
  type TaskPriority,
} from '@models';
import { dateDue, isOverdue, priorityContent, priorityLabel } from '@utils';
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
  onEdit: (id: TaskId, input: NewTaskInput) => void;
}

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-success/15 text-success',
  medium: 'bg-warning/15 text-warning',
  high: 'bg-danger/15 text-danger',
};

export const TaskItem = memo(function TaskItem({
  task,
  onToggle,
  onRemove,
  onEdit,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState<TaskPriority>(
    task.priority,
  );
  const [draftDueDate, setDraftDueDate] = useState(task.dueDate ?? '');
  const [error, setError] = useState<string | null>(null);
  const skipBlurRef = useRef(false);

  const dueDate = task.dueDate ? new Date(`${task.dueDate}T00:00:00`) : null;
  const overdue = isOverdue(task);

  const startEditing = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftDueDate(task.dueDate ?? '');
    setError(null);
    skipBlurRef.current = false;
    setIsEditing(true);
  };

  const stopEditing = () => {
    setIsEditing(false);
    setError(null);
  };

  const commit = () => {
    const result = taskSchema.safeParse({ title: draftTitle });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Tarea invalida');

      return false;
    }

    onEdit(task.id, {
      title: result.data.title,
      priority: draftPriority,
      dueDate: draftDueDate || undefined,
    });
    stopEditing();

    return true;
  };

  const cancel = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setDraftDueDate(task.dueDate ?? '');
    stopEditing();
  };

  const onTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (error) setError(null);

    setDraftTitle(event.target.value);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return;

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

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (skipBlurRef.current) {
      skipBlurRef.current = false;

      return;
    }

    const next = event.relatedTarget as Node | null;

    if (next && event.currentTarget.contains(next)) return;

    if (!commit()) cancel();
  };

  return (
    <li className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface p-3 text-sm md:gap-4 md:px-4">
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
        <div
          className="flex flex-1 flex-col gap-2"
          onBlur={onBlur}
          onKeyDown={onKeyDown}
        >
          <input
            value={draftTitle}
            onChange={onTitleChange}
            autoFocus
            aria-label={`Editar tarea: ${task.title}`}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `task-edit-error-${task.id}` : undefined}
            className="w-full rounded-md border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
          />

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={draftPriority}
              onChange={(event) =>
                setDraftPriority(event.target.value as TaskPriority)
              }
              aria-label={`Editar prioridad: ${task.title}`}
              className="rounded-md border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
            >
              {priorityContent.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={draftDueDate}
              onChange={(event) => setDraftDueDate(event.target.value)}
              aria-label={`Editar vencimiento: ${task.title}`}
              className="rounded-md border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
            />

            {draftDueDate && (
              <Button
                onClick={() => setDraftDueDate('')}
                aria-label={`Quitar vencimiento: ${task.title}`}
                className="px-2 py-1 text-xs text-text-muted transition-colors hover:text-danger"
              >
                Quitar
              </Button>
            )}
          </div>

          {error && (
            <p
              id={`task-edit-error-${task.id}`}
              className="text-xs text-danger"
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
            className={`min-w-0 truncate rounded text-left transition-colors ${
              task.completed
                ? 'text-text-muted line-through'
                : 'text-text hover:text-primary'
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
                  overdue ? 'text-danger' : 'text-text-muted'
                }`}
              >
                {overdue && <span className="sr-only">Vencida </span>}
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
        className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-danger/10 hover:text-danger"
      >
        <GrTrash className="size-5" />
      </Button>
    </li>
  );
});
