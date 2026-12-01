import type { TaskPriority } from '@models';
import { priorityContent } from '@utils';

interface Props {
  value: TaskPriority;
  onChange: (priority: TaskPriority) => void;
  ariaLabel?: string;
}

export const PrioritySelect = ({ value, onChange, ariaLabel }: Props) => {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as TaskPriority)}
      aria-label={ariaLabel}
      className="rounded-lg border border-border bg-field px-2 py-1 text-sm text-text transition-colors focus:border-border-focus"
    >
      {priorityContent.map((item) => (
        <option key={item.id} value={item.id}>
          {item.label}
        </option>
      ))}
    </select>
  );
};
