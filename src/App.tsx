import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  type NewTaskInput,
  type Task,
  type TaskFilter,
  type TaskId,
  type TaskSort,
} from '@models';
import { createSampleTasks, isOverdue, normalizeText, sortTasks } from '@utils';
import { useTasks } from '@hooks/useTasks';
import {
  AddTask,
  Aside,
  Footer,
  Header,
  SortTasks,
  TaskList,
  UndoToast,
} from '@components';

interface PendingUndo {
  id: string;
  message: string;
  entries: { task: Task; index: number }[];
}

function App() {
  const { tasks, dispatch } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [sort, setSort] = useState<TaskSort>('recent');
  const [search, setSearch] = useState('');
  const [pendingUndo, setPendingUndo] = useState<PendingUndo | null>(null);
  const taskListRef = useRef<HTMLDivElement>(null);

  const visibleTasks = useMemo(() => {
    const normalizedSearch = normalizeText(search.trim());

    return sortTasks(
      tasks
        .filter((task) => {
          if (filter === 'active') return !task.completed;
          if (filter === 'completed') return task.completed;
          if (filter === 'overdue') return isOverdue(task);
          return true;
        })
        .filter((task) => normalizeText(task.title).includes(normalizedSearch)),
      sort,
    );
  }, [tasks, filter, search, sort]);

  const toggleTask = useCallback(
    (id: TaskId) => dispatch({ type: 'task/toggle', id }),
    [dispatch],
  );

  const addTask = useCallback(
    (input: NewTaskInput) =>
      dispatch({
        type: 'task/add',
        task: {
          id: crypto.randomUUID(),
          ...input,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      }),
    [dispatch],
  );

  const removeTask = useCallback(
    (id: TaskId) => {
      const index = tasks.findIndex((item) => item.id === id);

      if (index === -1) return;

      const task = tasks[index];

      setPendingUndo({
        id: crypto.randomUUID(),
        message: 'Tarea eliminada',
        entries: [{ task, index }],
      });
      dispatch({ type: 'task/remove', id });
      taskListRef.current?.focus();
    },
    [tasks, dispatch],
  );

  const editTask = useCallback(
    (id: TaskId, input: NewTaskInput) =>
      dispatch({ type: 'task/update', id, input }),
    [dispatch],
  );

  const clearCompleted = useCallback(() => {
    const entries = tasks
      .map((task, index) => ({ task, index }))
      .filter(({ task }) => task.completed);

    if (entries.length === 0) return;

    setPendingUndo({
      id: crypto.randomUUID(),
      message:
        entries.length === 1
          ? '1 tarea eliminada'
          : `${entries.length} tareas eliminadas`,
      entries,
    });
    dispatch({ type: 'task/clear-completed' });
    taskListRef.current?.focus();
  }, [tasks, dispatch]);

  const undo = useCallback(() => {
    if (!pendingUndo) return;

    dispatch({ type: 'task/restore', entries: pendingUndo.entries });
    setPendingUndo(null);
  }, [pendingUndo, dispatch]);

  const dismissUndo = useCallback(() => setPendingUndo(null), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.getElementById('task-search')?.focus();
        return;
      }

      if (isEditable || event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === '/') {
        event.preventDefault();
        document.getElementById('task-search')?.focus();
      } else if (event.key.toLowerCase() === 'n') {
        event.preventDefault();
        document.getElementById('task-add')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const resetFilters = useCallback(() => {
    setFilter('all');
    setSearch('');
  }, []);

  const loadSamples = useCallback(() => {
    dispatch({ type: 'task/replace', tasks: createSampleTasks() });
  }, [dispatch]);

  const importTasks = useCallback(
    (imported: Task[]) => {
      dispatch({ type: 'task/replace', tasks: imported });
    },
    [dispatch],
  );

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] gap-3 overflow-hidden p-3 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)_auto] md:gap-4 md:p-4 md:[grid-template-areas:'aside_main'_'aside_footer']">
      <Aside
        tasks={tasks}
        filter={filter}
        onFilterChanged={setFilter}
        search={search}
        onSearchChange={setSearch}
        onClearCompleted={clearCompleted}
        onImportTasks={importTasks}
        className="md:[grid-area:aside]"
      />

      <main className="flex min-h-0 min-w-0 flex-col gap-3 md:[grid-area:main] lg:mx-auto lg:w-full lg:max-w-4xl">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3">
          <Header />

          <SortTasks value={sort} onChange={setSort} />
        </div>

        <AddTask onAdd={addTask} />

        <TaskList
          ref={taskListRef}
          tasks={visibleTasks}
          hasTasks={tasks.length > 0}
          onToggle={toggleTask}
          onRemove={removeTask}
          onEdit={editTask}
          onResetFilters={resetFilters}
          onLoadSamples={loadSamples}
        />
      </main>

      <Footer className="md:[grid-area:footer]" />

      {pendingUndo && (
        <UndoToast
          key={pendingUndo.id}
          message={pendingUndo.message}
          onUndo={undo}
          onDismiss={dismissUndo}
        />
      )}
    </div>
  );
}

export default App;
