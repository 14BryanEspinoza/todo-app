import type { Ref } from 'react';
import type { NewTaskInput, Task, TaskId } from '@models';
import { IoMdCheckboxOutline } from 'react-icons/io';
import { TaskItem } from '@components/Molecules';

interface Props {
  tasks: Task[];
  onToggle: (id: TaskId) => void;
  onRemove: (id: TaskId) => void;
  onEdit: (id: TaskId, input: NewTaskInput) => void;
  ref?: Ref<HTMLDivElement>;
}

export const TaskList = ({ tasks, onToggle, onRemove, onEdit, ref }: Props) => {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="min-h-0 flex-1 scroll-thin overflow-y-auto pr-1"
    >
      {tasks.length === 0 ? (
        <p className="flex h-full flex-col items-center justify-center gap-2 py-10 text-xl text-text-muted">
          <IoMdCheckboxOutline className="size-10" />
          No hay tareas que mostrar
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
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
