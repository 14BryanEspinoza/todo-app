import { useState } from 'react';
import type { Task, TaskFilter } from '@models';
import { dateShort } from '@utils';
import {
  ClearCompleted,
  Filters,
  SearchBar,
  Statistics,
  Title,
  ToggleTheme,
} from '@components/Molecules';
import { Time } from '@components/Atoms';

interface Props {
  tasks: Task[];
  filter: TaskFilter;
  search: string;
  onFilterChanged: (filter: TaskFilter) => void;
  onSearchChange: (value: string) => void;
  onClearCompleted: () => void;
  className?: string;
}

export const Aside = ({
  tasks,
  filter,
  search,
  onFilterChanged,
  onSearchChange,
  onClearCompleted,
  className,
}: Props) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <aside
      id="app-aside"
      className={`m-4 flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-surface panel-shadow transition-[width] duration-300 md:h-[calc(100dvh-2rem)] ${isCollapsed ? 'p-2 md:w-16' : 'p-4 md:w-[20dvw]'} ${className}`}
    >
      <Title
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed((prev) => !prev)}
      />

      {!isCollapsed && (
        <>
          <SearchBar value={search} onChange={onSearchChange} />

          <div className="my-4">
            <h2 className="text-base font-bold text-text/80">Filtros</h2>

            <Filters active={filter} onFilterChanged={onFilterChanged} />
          </div>

          <div>
            <h2 className="text-base font-bold text-text/80">Estadísticas</h2>

            <Statistics tasks={tasks} />
          </div>

          <ClearCompleted
            completedCount={completedCount}
            onClear={onClearCompleted}
          />
        </>
      )}

      <div
        className={`my-2 mt-auto flex items-center ${isCollapsed ? 'justify-center' : 'justify-between border-t-2 border-border px-4 pt-4'}`}
      >
        <ToggleTheme />

        <Time
          date={dateShort({ date: new Date() })}
          className={`text-sm ${isCollapsed ? 'hidden' : 'block'}`}
        />
      </div>
    </aside>
  );
};
