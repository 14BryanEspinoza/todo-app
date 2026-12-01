import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { taskSchema, type NewTaskInput, type TaskPriority } from '@models';
import { Button, Input } from '@components/Atoms';
import { PrioritySelect } from '@components/Molecules/PrioritySelect';

interface Props {
  onAdd: (input: NewTaskInput) => void;
}

export const AddTask = ({ onAdd }: Props) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = taskSchema.safeParse({
      title,
      priority,
      dueDate: dueDate || undefined,
    });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Tarea Invalida');
      return;
    }

    onAdd(result.data);
    setTitle('');
    setPriority('medium');
    setDueDate('');
    setError(null);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (error) setError(null);

    setTitle(e.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-xl border border-border bg-surface p-4 panel-shadow md:p-5"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <Input
          id="task-add"
          label="Agregar tarea"
          type="text"
          placeholder="¿Qué necesitas hacer hoy?"
          autoComplete="off"
          value={title}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'task-add-error' : undefined}
          className="py-2.5"
        />

        <Button
          type="submit"
          className="shrink-0 justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-text-inverse transition-colors hover:bg-primary-hover"
        >
          Agregar
        </Button>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-border/60 pt-3">
        <label className="flex items-center gap-2 text-xs text-text-muted md:text-sm">
          Prioridad
          <PrioritySelect value={priority} onChange={setPriority} />
        </label>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-xs text-text-muted md:text-sm">
            Vence
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg border border-border bg-field px-2.5 py-1 text-xs text-text transition-colors focus:border-border-focus md:text-sm"
            />
          </label>

          {dueDate && (
            <Button
              onClick={() => setDueDate('')}
              aria-label="Quitar fecha de vencimiento"
              className="rounded-md px-2 py-1 text-xs text-text-muted transition-colors hover:text-danger"
            >
              Quitar
            </Button>
          )}
        </div>
      </div>

      {error && (
        <p
          id="task-add-error"
          className="mt-2.5 text-xs text-danger md:text-sm"
        >
          {error}
        </p>
      )}
    </form>
  );
};
