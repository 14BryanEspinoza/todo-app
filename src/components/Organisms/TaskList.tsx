import type { Ref } from 'react';
import type { NewTaskInput, Task, TaskId } from '@models';
import { IoMdCheckboxOutline } from 'react-icons/io';
import { MdFilterListOff } from 'react-icons/md';
import { Button } from '@components/Atoms';
import { TaskItem } from '@components/Molecules';

interface Props {
  tasks: Task[];
  hasTasks: boolean;
  onToggle: (id: TaskId) => void;
  onRemove: (id: TaskId) => void;
  onEdit: (id: TaskId, input: NewTaskInput) => void;
  onResetFilters: () => void;
  onLoadSamples: () => void;
  ref?: Ref<HTMLDivElement>;
}

export const TaskList = ({
  tasks,
  hasTasks,
  onToggle,
  onRemove,
  onEdit,
  onResetFilters,
  onLoadSamples,
  ref,
}: Props) => {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="min-h-0 flex-1 scroll-thin overflow-y-auto pr-1.5 pb-2"
    >
      {tasks.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-surface/40 px-4 py-10 text-center">
          {hasTasks ? (
            <>
              <MdFilterListOff className="size-10 text-text-muted" />
              <div className="flex flex-col gap-1">
                <p className="text-base font-bold text-text">
                  Sin resultados para esta vista
                </p>
                <p className="text-xs text-text-muted md:text-sm">
                  Prueba cambiando el filtro o limpiando tu búsqueda.
                </p>
              </div>
              <Button
                onClick={onResetFilters}
                className="rounded-lg border border-border bg-field px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-surface-hover md:text-sm"
              >
                Limpiar filtros
              </Button>
            </>
          ) : (
            <>
              <IoMdCheckboxOutline className="size-10 text-primary" />
              <div className="flex flex-col gap-1">
                <p className="text-base font-bold text-text">
                  Aún no tienes tareas
                </p>
                <p className="text-xs text-text-muted md:text-sm">
                  Agrega tu primera tarea arriba o carga ejemplos para probar.
                </p>
              </div>
              <Button
                onClick={onLoadSamples}
                className="rounded-lg border border-border bg-field px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-surface-hover md:text-sm"
              >
                Cargar tareas de ejemplo
              </Button>
            </>
          )}
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onRemove={onRemove}
              onEdit={onEdit}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
