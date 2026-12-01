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
      className={`flex max-h-[48dvh] scroll-thin flex-col gap-4 overflow-y-auto rounded-xl border border-border bg-surface p-4 panel-shadow transition-[width] duration-300 md:h-full md:max-h-none md:gap-5 md:p-5 ${isCollapsed ? 'md:w-18' : 'md:w-64 lg:w-80'} ${className}`}
    >
      <Title
        isCollapsed={isCollapsed}
        onToggle={() => setIsCollapsed((prev) => !prev)}
      />

      {!isCollapsed && (
        <div className="flex flex-col gap-5">
          <SearchBar value={search} onChange={onSearchChange} />

          <section className="flex flex-col gap-2 border-t border-border/60 pt-4">
            <h2 className="hidden text-xs font-bold tracking-wider text-text-muted uppercase md:block">
              Filtros
            </h2>

            <Filters active={filter} onFilterChanged={onFilterChanged} />
          </section>

          <section className="flex flex-col gap-2.5 border-t border-border/60 pt-4">
            <h2 className="hidden text-xs font-bold tracking-wider text-text-muted uppercase md:block">
              Estadísticas
            </h2>

            <Statistics tasks={tasks} />
          </section>

          <section className="flex flex-col gap-2.5 border-t border-border/60 pt-4">
            <ClearCompleted
              completedCount={completedCount}
              onClear={onClearCompleted}
            />

            <BackupActions tasks={tasks} onImport={onImportTasks} />
          </section>
        </div>
      )}

      <div
        className={`mt-auto hidden items-center md:flex ${isCollapsed ? 'justify-center' : 'justify-between border-t border-border/60 pt-4'}`}
      >
        <Time
          date={dateShort({ date: new Date() })}
          className={`text-xs text-text-muted ${isCollapsed ? 'hidden' : 'block'}`}
        />
      </div>
    </aside>
  );
};
