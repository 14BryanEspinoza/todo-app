import { useState } from 'react';
import { type TaskFilter, type TaskId } from '@models';
import { normalizeText } from '@utils';
import { useTasks } from '@/hooks/useTasks';
import { AddTask, Aside, Footer, Header, TaskList } from '@components';

const template = "[grid-template-areas:'aside_main'_'aside_footer']";

function App() {
  const { tasks, dispatch } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [search, setSearch] = useState('');

  const normalizedSearch = normalizeText(search.trim());

  const visibleTask = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .filter((task) => normalizeText(task.title).includes(normalizedSearch));

  const toggleTask = (id: TaskId) => dispatch({ type: 'task/toggle', id });

  const addTasks = (title: string) => dispatch({ type: 'task/add', title });

  const removeTask = (id: TaskId) => dispatch({ type: 'task/remove', id });

  const editTask = (id: TaskId, title: string) =>
    dispatch({ type: 'task/update', id, title });

  const clearCompleted = () => dispatch({ type: 'task/clear-completed' });

  return (
    <div
      className={`grid min-h-screen grid-cols-[auto_1fr] grid-rows-[1fr_auto] ${template}`}
    >
      <Aside
        tasks={tasks}
        filter={filter}
        onFilterChanged={setFilter}
        search={search}
        onSearchChange={setSearch}
        onClearCompleted={clearCompleted}
        className="[grid-area:aside]"
      />

      <main className="m-4 min-w-0 [grid-area:main]">
        <Header />

        <AddTask onAdd={addTasks} />

        <TaskList
          tasks={visibleTask}
          onToggle={toggleTask}
          onRemove={removeTask}
          onEdit={editTask}
        />
      </main>

      <Footer className="m-4 [grid-area:footer]" />
    </div>
  );
}

export default App;
