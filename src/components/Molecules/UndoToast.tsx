import { Button } from '@components/Atoms';

interface Props {
  message: string;
  onUndo: () => void;
}

export const UndoToast = ({ message, onUndo }: Props) => {
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3 text-sm panel-shadow"
    >
      <span className="text-text">{message}</span>

      <Button
        onClick={onUndo}
        className="font-bold text-primary hover:scale-none hover:text-primary-hover active:scale-none"
      >
        Deshacer
      </Button>
    </div>
  );
};
