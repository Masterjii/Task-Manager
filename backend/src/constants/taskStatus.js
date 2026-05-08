const TASK_STATUS = Object.freeze({
  PENDING: 'Pending',
  COMPLETED: 'Completed'
});

const TASK_STATUSES = Object.values(TASK_STATUS);

module.exports = {
  TASK_STATUS,
  TASK_STATUSES
};
