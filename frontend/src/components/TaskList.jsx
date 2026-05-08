import TaskItem from './TaskItem';

function TaskList({
  tasks,
  isLoading,
  activeFilter,
  updatingTaskIds,
  deletingTaskIds,
  onToggleTask,
  onDeleteTask
}) {
  if (isLoading) {
    return (
      <div className="state-message">
        <div className="loader" aria-hidden="true" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-message">
        <p>No {activeFilter === 'All' ? '' : activeFilter.toLowerCase()} tasks yet.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isUpdating={updatingTaskIds.includes(task.id)}
          isDeleting={deletingTaskIds.includes(task.id)}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
