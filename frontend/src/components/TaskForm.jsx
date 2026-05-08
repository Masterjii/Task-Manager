import { useState } from 'react';

import { TASK_STATUS } from '../constants/taskConstants';

function TaskForm({ onAddTask, isSubmitting }) {
  const [taskName, setTaskName] = useState('');
  const [status, setStatus] = useState(TASK_STATUS.PENDING);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!taskName.trim()) {
      setFormError('Enter a task name before adding it.');
      return;
    }

    setFormError('');
    const wasCreated = await onAddTask(taskName.trim(), status);

    if (wasCreated) {
      setTaskName('');
      setStatus(TASK_STATUS.PENDING);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="taskName">Task name</label>
        <input
          id="taskName"
          name="taskName"
          type="text"
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
          placeholder="Add a task"
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          disabled={isSubmitting}
        >
          <option value={TASK_STATUS.PENDING}>Pending</option>
          <option value={TASK_STATUS.COMPLETED}>Completed</option>
        </select>
      </div>

      {formError ? <p className="form-error">{formError}</p> : null}

      <button type="submit" className="primary-button" disabled={isSubmitting}>
        {isSubmitting ? 'Adding...' : 'Add task'}
      </button>
    </form>
  );
}

export default TaskForm;
