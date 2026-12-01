import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { MdClose } from 'react-icons/md';
import { Button } from '@components/Atoms';

interface Props {
  message: string;
  onUndo: () => void;
  onDismiss: () => void;
}

const TOAST_DURATION = 5000;

export const UndoToast = ({ message, onUndo, onDismiss }: Props) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const remainingRef = useRef(TOAST_DURATION);
  const deadlineRef = useRef(0);
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (isPaused) return;

    deadlineRef.current = Date.now() + remainingRef.current;

    const timer = window.setTimeout(onDismiss, remainingRef.current);

    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, deadlineRef.current - Date.now());
    };
  }, [isPaused, onDismiss]);

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;

    if (next && event.currentTarget.contains(next)) return;

    setIsFocused(false);
  };

  return (
    <div
      className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 animate-toast-enter items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3 text-sm panel-shadow md:bottom-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={onBlur}
    >
      <span role="status" aria-live="polite" className="text-text">
        {message}
      </span>

      <div className="flex items-center gap-3">
        <Button
          onClick={onUndo}
          className="font-bold text-primary transition-colors hover:text-primary-hover"
        >
          Deshacer
        </Button>

        <Button
          onClick={onDismiss}
          aria-label="Cerrar aviso"
          className="rounded-lg p-1 text-text-muted transition-colors hover:text-text"
        >
          <MdClose className="size-4" />
        </Button>
      </div>
    </div>
  );
};
