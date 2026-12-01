import { socialNetworks } from '@utils';
import { Link } from '@components/Atoms';

interface Props {
  className?: string;
}

export const Footer = ({ className }: Props) => {
  return (
    <footer
      className={`flex items-center justify-between gap-4 border-t border-border/60 px-1 pt-3 ${className}`}
    >
      <p className="hidden font-serif text-sm tracking-widest text-text italic md:block">
        "Programa no para resolver problemas, sino para crear soluciones."
      </p>

      <div className="flex gap-3 md:gap-5">
        {socialNetworks.map((link) => (
          <Link
            key={link.label}
            url={link.url}
            aria-label={link.label}
            className="text-text hover:text-text-muted"
            target
          >
            <link.icon className="size-5" />
          </Link>
        ))}
      </div>

      <small className="text-xs text-text-muted">
        &copy; 2026 - 14BryanEspinoza
      </small>
    </footer>
  );
};
