import { dateLong } from '@utils';
import { Time } from '@components/Atoms';
import { ToggleTheme } from '@components/Molecules';

export const Header = () => {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1">
        <Time
          date={dateLong({ date: new Date() })}
          className="text-sm font-bold md:text-base"
        />

        <p className="text-xs text-text-muted md:text-sm">Lista de tareas</p>
      </div>

      <ToggleTheme />
    </div>
  );
};
