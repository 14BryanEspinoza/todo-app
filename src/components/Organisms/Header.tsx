import type { ReactNode } from 'react';
import { dateLong } from '@utils';
import { Time } from '@components/Atoms';
import { ToggleTheme } from '@components/Molecules';

interface Props {
  actions?: ReactNode;
}

export const Header = ({ actions }: Props) => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface/80 px-4 py-3 panel-shadow backdrop-blur-xs md:px-5 md:py-3.5">
      <div className="flex min-w-0 flex-col gap-0.5">
        <Time
          date={dateLong({ date: new Date() })}
          className="text-xs font-bold text-primary capitalize md:text-sm"
        />

        <p className="text-xs text-text-muted md:text-sm">
          Organiza tus tareas del día
        </p>
      </div>

      <div className="flex items-center gap-2.5 md:gap-3">
        {actions}
        <ToggleTheme />
      </div>
    </header>
  );
};
