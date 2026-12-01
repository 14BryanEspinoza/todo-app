import { Button } from '@components/Atoms';

interface Props {
  completedCount: number;
  onClear: () => void;
}

export const ClearCompleted = ({ completedCount, onClear }: Props) => {
  if (completedCount === 0) return null;

  return (
    <Button
      onClick={onClear}
      className="w-full justify-center rounded-xl border border-border px-4 py-2 text-sm text-text-muted hover:scale-none hover:text-danger active:scale-none"
    >
      Limpiar completadas ({completedCount})
    </Button>
  );
};
