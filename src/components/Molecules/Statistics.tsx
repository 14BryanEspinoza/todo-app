import type { Task } from '@models';
import { FaTasks } from 'react-icons/fa';
import { IoCheckmarkDone } from 'react-icons/io5';
import { MdOutlineIndeterminateCheckBox } from 'react-icons/md';
import { Badged } from '@components/Atoms';

interface Props {
  tasks: Task[];
}

export const Statistics = ({ tasks }: Props) => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return (
    <div className="grid grid-cols-3 gap-2 md:flex md:flex-col md:gap-2">
      <Badged
        icon={<FaTasks className="size-4" />}
        label="Totales"
        value={total}
      />

      <Badged
        icon={<IoCheckmarkDone className="size-4" />}
        label="Completadas"
        value={completed}
      />

      <Badged
        icon={<MdOutlineIndeterminateCheckBox className="size-4" />}
        label="Pendientes"
        value={pending}
      />
    </div>
  );
};
