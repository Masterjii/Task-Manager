const taskService = require('../services/taskService');
const { sendSuccess } = require('../utils/apiResponse');

const getTasks = async (_req, res) => {
  const tasks = await taskService.getAllTasks();
  return sendSuccess(res, 200, 'Tasks retrieved successfully', tasks);
};

const createTask = async (req, res) => {
  const task = await taskService.createTask(req.body);
  return sendSuccess(res, 201, 'Task created successfully', task);
};

const updateTask = async (req, res) => {
  const task = await taskService.updateTaskStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, 'Task updated successfully', task);
};

const deleteTask = async (req, res) => {
  await taskService.deleteTask(req.params.id);
  return sendSuccess(res, 200, 'Task deleted successfully');
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
