import type { ComponentPropsWithRef } from 'react';

type Props = ComponentPropsWithRef<'button'>;

const styleBase =
  'flex cursor-pointer items-center gap-2 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50';

export const Button = ({ type = 'button', className = '', ...rest }: Props) => {
  return (
    <button type={type} className={`${styleBase} ${className}`} {...rest} />
  );
};
