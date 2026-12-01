import type { TaskFilter } from '@models';
import { filtersContent } from '@utils';
import { Button } from '@components/Atoms';

interface Props {
  active: TaskFilter;
  onFilterChanged: (filter: TaskFilter) => void;
}

export const Filters = ({ active, onFilterChanged }: Props) => {
  return (
    <div className="grid grid-cols-2 gap-1 md:flex md:flex-col md:gap-1">
      {filtersContent.map((item) => {
        const isActive = active === item.id;

        return (
          <Button
            key={item.id}
            aria-pressed={isActive}
            onClick={() => onFilterChanged(item.id)}
            className={`items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-xs font-bold md:justify-start md:px-3 md:py-2 md:text-sm ${isActive ? 'bg-primary/15 text-primary' : 'text-text-muted hover:bg-field hover:text-text'}`}
          >
            <item.icon className="hidden size-4 md:block" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );
};
