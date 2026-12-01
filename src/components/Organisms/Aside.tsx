import { useState } from 'react';
import type { Task, TaskFilter } from '@models';
import { countTasks, dateShort } from '@utils';
import {
  BackupActions,
  ClearCompleted,
  Filters,
  SearchBar,
  Statistics,
  Title,
} from '@components/Molecules';
import { Time } from '@components/Atoms';

interface Props {
  tasks: Task[];
  filter: TaskFilter;
  search: string;
  onFilterChanged: (filter: TaskFilter) => void;
  onSearchChange: (value: string) => void;
  onClearCompleted: () => void;
  onImportTasks: (tasks: Task[]) => void;
  className?: string;
}

export const Aside = ({
  tasks,
  filter,
  search,
  onFilterChanged,
  onSearchChange,
  onClearCompleted,
  onImportTasks,
  className,
}: Props) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { completed: completedCount } = countTasks(tasks);

  return (
    <aside
      id="app-aside"
      className={`flex max-h-[45dvh] scroll-thin flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-surface p-3 panel-shadow transition-[width] duration-300 md:h-full md:max-h-none md:gap-4 md:p-4 ${isCollapsed ? 'md:w-16' : 'md:w-60 lg:w-72'} ${className}`}
    >
      <Title
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed((prev) => !prev)}
      />

      {!isCollapsed && (
        <>
          <SearchBar value={search} onChange={onSearchChange} />

          <div className="flex flex-col gap-1.5">
            <h2 className="hidden text-xs font-bold tracking-wider text-text-muted uppercase md:block">
              Filtros
            </h2>

            <Filters active={filter} onFilterChanged={onFilterChanged} />
          </div>

          <div className="flex flex-col gap-1.5">
            <h2 className="hidden text-xs font-bold tracking-wider text-text-muted uppercase md:block">
              Estadísticas
            </h2>

            <Statistics tasks={tasks} />
          </div>

          <ClearCompleted
            completedCount={completedCount}
            onClear={onClearCompleted}
          />

          <BackupActions tasks={tasks} onImport={onImportTasks} />
        </>
      )}

      <div
        className={`mt-auto hidden items-center md:flex ${isCollapsed ? 'justify-center' : 'justify-between border-t-2 border-border pt-4'}`}
      >
        <Time
          date={dateShort({ date: new Date() })}
          className={`text-sm ${isCollapsed ? 'hidden' : 'block'}`}
        />
      </div>
    </aside>
  );
};
