import type { TaskSort } from '@models';

interface Props {
  value: TaskSort;
  onChange: (sort: TaskSort) => void;
}

const sortOptions: { id: TaskSort; label: string }[] = [
  { id: 'recent', label: 'Más recientes' },
  { id: 'priority', label: 'Prioridad' },
  { id: 'dueDate', label: 'Vencimiento' },
];

export const SortTasks = ({ value, onChange }: Props) => {
  return (
    <div className="mb-2 flex items-center justify-end gap-2 text-sm text-text-muted">
      <label htmlFor="task-sort">Ordenar por</label>

      <select
        id="task-sort"
        value={value}
        onChange={(event) => onChange(event.target.value as TaskSort)}
        className="rounded-lg border border-border bg-bg/80 px-2 py-1 text-sm text-text"
      >
        {sortOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
