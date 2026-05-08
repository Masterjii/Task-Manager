import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { FILTERS, TASK_STATUS } from './constants/taskConstants';
import useTasks from './hooks/useTasks';

function App() {
  const {
    activeFilter,
    deletingTaskIds,
    error,
    filteredTasks,
    isLoading,
    isSubmitting,
    taskCounts,
    updatingTaskIds,
    addTask,
    loadTasks,
    removeTask,
    setActiveFilter,
    toggleTaskStatus
  } = useTasks();

  return (
    <main className="app-shell">
      <section className="app-header" aria-labelledby="app-title">
        <div>
          <p className="eyebrow">Task Manager</p>
          <h1 id="app-title">Plan the work. Finish the work.</h1>
        </div>
        <div className="summary">
          <span>{taskCounts[FILTERS.ALL]} total</span>
          <strong>{taskCounts[TASK_STATUS.PENDING]} pending</strong>
        </div>
      </section>

      <section className="workspace" aria-label="Task workspace">
        <TaskForm onAddTask={addTask} isSubmitting={isSubmitting} />

        <div className="task-panel">
          <FilterBar
            activeFilter={activeFilter}
            counts={taskCounts}
            onFilterChange={setActiveFilter}
          />

          {error ? (
            <div className="alert" role="alert">
              <span>{error}</span>
              <button type="button" onClick={loadTasks}>Retry</button>
            </div>
          ) : null}

          <TaskList
            tasks={filteredTasks}
            isLoading={isLoading}
            activeFilter={activeFilter}
            updatingTaskIds={updatingTaskIds}
            deletingTaskIds={deletingTaskIds}
            onToggleTask={toggleTaskStatus}
            onDeleteTask={removeTask}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
