import { BiMoon, BiSun } from 'react-icons/bi';
import { useTheme } from '@context/useTheme';
import { Button } from '@components/Atoms';

export const ToggleTheme = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Button
      onClick={toggleTheme}
      aria-label={isDark ? 'cambiar a tema claro' : 'cambiar a tema oscuro'}
      title={isDark ? 'Tema Claro' : 'Tema Oscuro'}
      className="rounded-xl border border-border bg-field p-2 transition-colors hover:bg-surface-hover"
    >
      {isDark ? <BiSun className="size-5" /> : <BiMoon className="size-5" />}
    </Button>
  );
};
