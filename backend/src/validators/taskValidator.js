const AppError = require('../errors/AppError');
const { TASK_STATUSES } = require('../constants/taskStatus');

const validateCreateTask = (req) => {
  const { taskName, status } = req.body || {};
  const details = {};

  if (typeof taskName !== 'string' || taskName.trim().length === 0) {
    details.taskName = 'taskName is required and must be a non-empty string';
  }

  if (!TASK_STATUSES.includes(status)) {
    details.status = `status is required and must be one of: ${TASK_STATUSES.join(', ')}`;
  }

  return Object.keys(details).length
    ? new AppError('Validation failed', 400, details)
    : null;
};

const validateUpdateTask = (req) => {
  const { id } = req.params;
  const { status } = req.body || {};
  const details = {};

  if (typeof id !== 'string' || id.trim().length === 0) {
    details.id = 'Task ID is required';
  }

  if (status !== undefined && !TASK_STATUSES.includes(status)) {
    details.status = `status must be one of: ${TASK_STATUSES.join(', ')}`;
  }

  return Object.keys(details).length
    ? new AppError('Validation failed', 400, details)
    : null;
};

module.exports = {
  validateCreateTask,
  validateUpdateTask
};
