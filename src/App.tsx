import { useEffect, useState } from 'react';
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

  useEffect(() => {
    if (!pendingUndo) return;

    const timer = setTimeout(() => setPendingUndo(null), 5000);

    return () => clearTimeout(timer);
  }, [pendingUndo]);

  const normalizedSearch = normalizeText(search.trim());

  const visibleTask = sortTasks(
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

  const toggleTask = (id: TaskId) => dispatch({ type: 'task/toggle', id });

  const addTasks = (input: NewTaskInput) =>
    dispatch({ type: 'task/add', input });

  const removeTask = (id: TaskId) => {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    setPendingUndo({
      message: 'Tarea eliminada',
      entries: [{ task, index: tasks.indexOf(task) }],
    });
    dispatch({ type: 'task/remove', id });
  };

  const editTask = (id: TaskId, input: NewTaskInput) =>
    dispatch({ type: 'task/update', id, input });

  const clearCompleted = () => {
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
  };

  const undo = () => {
    if (!pendingUndo) return;

    dispatch({ type: 'task/restore', entries: pendingUndo.entries });
    setPendingUndo(null);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 grid-rows-[auto_1fr_auto] md:grid-cols-[auto_1fr] md:grid-rows-[1fr_auto] md:[grid-template-areas:'aside_main'_'aside_footer']">
      <Aside
        tasks={tasks}
        filter={filter}
        onFilterChanged={setFilter}
        search={search}
        onSearchChange={setSearch}
        onClearCompleted={clearCompleted}
        className="md:[grid-area:aside]"
      />

      <main className="m-4 min-w-0 md:[grid-area:main]">
        <Header />

        <AddTask onAdd={addTasks} />

        <SortTasks value={sort} onChange={setSort} />

        <TaskList
          tasks={visibleTask}
          onToggle={toggleTask}
          onRemove={removeTask}
          onEdit={editTask}
        />
      </main>

      <Footer className="m-4 md:[grid-area:footer]" />

      {pendingUndo && <UndoToast message={pendingUndo.message} onUndo={undo} />}
    </div>
  );
}

export default App;
