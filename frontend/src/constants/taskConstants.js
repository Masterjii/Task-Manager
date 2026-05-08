export const TASK_STATUS = Object.freeze({
  PENDING: 'Pending',
  COMPLETED: 'Completed'
});

export const FILTERS = Object.freeze({
  ALL: 'All',
  PENDING: TASK_STATUS.PENDING,
  COMPLETED: TASK_STATUS.COMPLETED
});

export const FILTER_OPTIONS = [
  FILTERS.ALL,
  FILTERS.PENDING,
  FILTERS.COMPLETED
];
