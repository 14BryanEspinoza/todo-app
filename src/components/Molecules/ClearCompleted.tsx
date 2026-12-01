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
      className="w-full justify-center rounded-xl border border-border bg-field px-4 py-2 text-sm text-text-muted transition-colors hover:border-danger/50 hover:text-danger"
    >
      Limpiar completadas ({completedCount})
    </Button>
  );
};
