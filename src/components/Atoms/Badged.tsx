import type { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  label: string;
  value: number;
}

export const Badged = ({ icon, label, value }: Props) => {
  return (
    <div className="flex items-center justify-between gap-1 text-[10px] md:text-sm">
      <div className="flex min-w-0 items-center gap-1.5">
        {icon}
        <p className="truncate text-text-muted">{label}</p>
      </div>

      <span className="rounded-md bg-field px-2 py-0.5 font-bold text-primary md:px-4">
        {value}
      </span>
    </div>
  );
};
