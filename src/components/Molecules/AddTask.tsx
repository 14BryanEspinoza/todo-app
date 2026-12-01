import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { taskSchema, type NewTaskInput, type TaskPriority } from '@models';
import { priorityContent } from '@utils';
import { Button, Input } from '@components/Atoms';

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

    const result = taskSchema.safeParse({ title });

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Tarea Invalida');
      return;
    }

    onAdd({
      title: result.data.title,
      priority,
      dueDate: dueDate || undefined,
    });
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
    <form onSubmit={handleSubmit} className="relative">
      <div className="relative flex items-center">
        <Input
          id="task-add"
          label="Agregar tarea"
          type="text"
          placeholder="Agregar tarea"
          autoComplete="off"
          value={title}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'task-add-error' : undefined}
          className="pr-28"
        />

        <Button
          type="submit"
          className="absolute inset-y-0 right-0 rounded-r-xl bg-primary px-4 text-sm font-bold text-text-inverse transition-colors hover:bg-primary-hover"
        >
          Agregar
        </Button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-text-muted">
          Prioridad
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="rounded-lg border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
          >
            {priorityContent.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-text-muted">
          Vence
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-lg border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
          />
        </label>
      </div>

      {error && (
        <p id="task-add-error" className="mt-2 ml-6 text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
};
