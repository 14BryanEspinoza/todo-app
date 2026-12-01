import { Button } from '@components/Atoms';

interface Props {
  message: string;
  onUndo: () => void;
}

export const UndoToast = ({ message, onUndo }: Props) => {
  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3 text-sm panel-shadow md:bottom-6"
    >
      <span className="text-text">{message}</span>

      <Button
        onClick={onUndo}
        className="font-bold text-primary transition-colors hover:text-primary-hover"
      >
        Deshacer
      </Button>
    </div>
  );
};
