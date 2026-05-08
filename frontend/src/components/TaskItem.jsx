import { TASK_STATUS } from '../constants/taskConstants';

function TaskItem({ task, isUpdating, isDeleting, onToggleTask, onDeleteTask }) {
  const isCompleted = task.status === TASK_STATUS.COMPLETED;
  const isBusy = isUpdating || isDeleting;

  return (
    <li className={isCompleted ? 'task-item completed' : 'task-item'}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={isCompleted}
          disabled={isBusy}
          onChange={() => onToggleTask(task)}
        />
        <span>
          <strong>{task.taskName}</strong>
          <small>{task.status}</small>
        </span>
      </label>

      <button
        type="button"
        className="delete-button"
        disabled={isBusy}
        onClick={() => onDeleteTask(task.id)}
        aria-label={`Delete ${task.taskName}`}
      >
        {isDeleting ? 'Deleting...' : 'Delete'}
      </button>
    </li>
  );
}

export default TaskItem;
