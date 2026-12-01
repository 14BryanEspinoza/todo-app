import type { Task } from '@models';
import { countTasks } from '@utils';
import { FaTasks } from 'react-icons/fa';
import { IoCheckmarkDone } from 'react-icons/io5';
import { MdOutlineIndeterminateCheckBox } from 'react-icons/md';
import { Badged } from '@components/Atoms';

interface Props {
  tasks: Task[];
}

export const Statistics = ({ tasks }: Props) => {
  const { total, completed, pending } = countTasks(tasks);
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="flex flex-col gap-2.5">
      <div className="rounded-lg border border-border bg-field p-2.5">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="text-text-muted">Progreso</span>
          <span className="font-bold text-text">{progress}%</span>
        </div>

        <div
          role="progressbar"
          aria-label="Progreso de tareas completadas"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full overflow-hidden rounded-full bg-surface"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-primary to-success transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 md:flex md:flex-col md:gap-3 md:pl-4">
        <Badged
          icon={<FaTasks className="size-4 text-primary" />}
          label="Totales"
          value={total}
        />

        <Badged
          icon={<IoCheckmarkDone className="size-4 text-success" />}
          label="Completadas"
          value={completed}
          toneClass="text-success"
        />

        <Badged
          icon={
            <MdOutlineIndeterminateCheckBox className="size-4 text-warning" />
          }
          label="Pendientes"
          value={pending}
          toneClass="text-warning"
        />
      </div>
    </div>
  );
};
