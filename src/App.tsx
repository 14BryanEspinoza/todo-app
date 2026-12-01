import { useCallback, useMemo, useRef, useState } from 'react';
import {
  type NewTaskInput,
  type Task,
  type TaskFilter,
  type TaskId,
  type TaskSort,
} from '@models';
import { isOverdue, normalizeText, sortTasks } from '@utils';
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

  const visibleTask = useMemo(() => {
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

  const addTasks = useCallback(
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
      const task = tasks.find((item) => item.id === id);

      if (!task) return;

      setPendingUndo({
        message: 'Tarea eliminada',
        entries: [{ task, index: tasks.indexOf(task) }],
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

  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] gap-3 overflow-hidden p-3 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)_auto] md:gap-4 md:p-4 md:[grid-template-areas:'aside_main'_'aside_footer']">
      <Aside
        tasks={tasks}
        filter={filter}
        onFilterChanged={setFilter}
        search={search}
        onSearchChange={setSearch}
        onClearCompleted={clearCompleted}
        className="md:[grid-area:aside]"
      />

      <main className="flex min-h-0 min-w-0 flex-col gap-3 md:[grid-area:main] lg:mx-auto lg:w-full lg:max-w-4xl">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3">
          <Header />

          <SortTasks value={sort} onChange={setSort} />
        </div>

        <AddTask onAdd={addTasks} />

        <TaskList
          ref={taskListRef}
          tasks={visibleTask}
          onToggle={toggleTask}
          onRemove={removeTask}
          onEdit={editTask}
        />
      </main>

      <Footer className="md:[grid-area:footer]" />

      {pendingUndo && (
        <UndoToast
          key={pendingUndo.entries[0].task.id}
          message={pendingUndo.message}
          onUndo={undo}
          onDismiss={dismissUndo}
        />
      )}
    </div>
  );
}

export default App;
