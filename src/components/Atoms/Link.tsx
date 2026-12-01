import type { ComponentPropsWithRef } from 'react';

interface Props extends Omit<ComponentPropsWithRef<'a'>, 'href' | 'target'> {
  url: string;
  target?: boolean;
}

const styleBase = 'inline-flex transition-colors duration-200';

export const Link = ({ url, className, target, ...rest }: Props) => {
  return (
    <a
      href={url}
      className={`${styleBase} ${className}`}
      target={target ? '_blank' : '_self'}
      rel={target ? 'noopener noreferrer' : undefined}
      {...rest}
    />
  );
};
