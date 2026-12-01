import { useRef, useState, type ChangeEvent } from 'react';
import type { Task } from '@models';
import { parseStoredTasks } from '@utils';
import { MdFileDownload, MdFileUpload } from 'react-icons/md';
import { Button } from '@components/Atoms';

interface Props {
  tasks: Task[];
  onImport: (tasks: Task[]) => void;
}

export const BackupActions = ({ tasks, onImport }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleExport = () => {
    const payload = JSON.stringify(tasks, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);

    link.href = url;
    link.download = `todo-app-backup-${dateStamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'success', text: 'Respaldo descargado' });
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseStoredTasks(text);

      if (!parsed) {
        setFeedback({ type: 'error', text: 'Formato de respaldo inválido' });
        return;
      }

      onImport(parsed);
      setFeedback({
        type: 'success',
        text: `${parsed.length} ${parsed.length === 1 ? 'tarea importada' : 'tareas importadas'}`,
      });
    } catch {
      setFeedback({ type: 'error', text: 'No se pudo leer el archivo' });
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-2 gap-2">
        <Button
          onClick={handleExport}
          disabled={tasks.length === 0}
          title="Exportar tareas a JSON"
          className="items-center justify-center gap-1.5 rounded-lg border border-border bg-field px-2.5 py-1.5 text-xs font-bold text-text transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MdFileDownload className="size-4" />
          Exportar
        </Button>

        <Button
          onClick={() => fileInputRef.current?.click()}
          title="Importar tareas desde JSON"
          className="items-center justify-center gap-1.5 rounded-lg border border-border bg-field px-2.5 py-1.5 text-xs font-bold text-text transition-colors hover:bg-surface-hover"
        >
          <MdFileUpload className="size-4" />
          Importar
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Seleccionar archivo JSON de respaldo"
      />

      {feedback && (
        <p
          role="status"
          className={`text-center text-[11px] ${
            feedback.type === 'error' ? 'text-danger' : 'text-success'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
};
