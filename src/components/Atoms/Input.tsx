import type { ComponentPropsWithoutRef } from 'react';

interface Props extends ComponentPropsWithoutRef<'input'> {
  id: string;
  label: string;
  className?: string;
}

const styleBase =
  'w-full rounded-xl border border-border bg-field px-4 py-2 text-sm text-text transition-colors placeholder:text-text-muted/70 focus:border-border-focus';

export const Input = ({ id, label, className = '', ...rest }: Props) => {
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>

      <input id={id} className={`${styleBase} ${className}`} {...rest} />
    </div>
  );
};
