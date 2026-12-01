import type { ReactNode } from 'react';

interface Props {
  url: string;
  children?: ReactNode;
  className?: string;
  target?: boolean;
}

const styleBase = 'inline-flex transition-colors duration-200';

export const Link = ({ url, children, className, target }: Props) => {
  return (
    <a
      href={url}
      className={`${styleBase} ${className}`}
      target={target ? '_blank' : '_self'}
      rel={target ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
};
