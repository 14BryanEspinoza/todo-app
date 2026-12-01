import { socialNetworks } from '@utils';
import { Link } from '@components/Atoms';

interface Props {
  className?: string;
}

export const Footer = ({ className }: Props) => {
  return (
    <footer
      className={`flex items-center justify-between gap-4 px-4 ${className}`}
    >
      <div className="flex gap-3 md:gap-5">
        {socialNetworks.map((link) => (
          <Link
            key={link.label}
            url={link.url}
            aria-label={link.label}
            className="text-text hover:text-text-muted"
            target
          >
            <link.icon className="size-4" />
          </Link>
        ))}
      </div>

      <small className="text-xs text-text-muted">
        &copy; 2026 - 14BryanEspinoza
      </small>
    </footer>
  );
};
