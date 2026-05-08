const { randomUUID } = require('crypto');

const AppError = require('../errors/AppError');
const { TASK_STATUS } = require('../constants/taskStatus');
const taskStore = require('../storage/taskStore');

const getAllTasks = async () => taskStore.findAll();

const createTask = async ({ taskName, status }) => {
  const timestamp = new Date().toISOString();
  const task = {
    id: randomUUID(),
    taskName: taskName.trim(),
    status,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  return taskStore.create(task);
};

const updateTaskStatus = async (id, status) => {
  const task = taskStore.findById(id);

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  return taskStore.update(id, {
    status: status || toggleStatus(task.status),
    updatedAt: new Date().toISOString()
  });
};

const deleteTask = async (id) => {
  if (!taskStore.remove(id)) {
    throw new AppError('Task not found', 404);
  }
};

const toggleStatus = (status) => (
  status === TASK_STATUS.PENDING ? TASK_STATUS.COMPLETED : TASK_STATUS.PENDING
);

module.exports = {
  getAllTasks,
  createTask,
  updateTaskStatus,
  deleteTask
};
