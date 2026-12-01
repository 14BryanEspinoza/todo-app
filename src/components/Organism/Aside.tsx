import { useState } from 'react';
import type { Task, TaskFilter } from '@models';
import { dateShort } from '@utils';
import {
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
  className?: string;
}

export const Aside = ({
  tasks,
  filter,
  search,
  onFilterChanged,
  onSearchChange,
  className,
}: Props) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      id="app-aside"
      className={`m-4 flex h-[calc(100dvh-2rem)] flex-col gap-4 overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-black transition-[width] duration-300 ${isCollapsed ? 'w-16 p-2' : 'w-[20dvw] p-4'} ${className}`}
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
