let tasks = [];

const findAll = () => [...tasks];

const findById = (id) => tasks.find((task) => task.id === id);

const create = (task) => {
  tasks.push(task);
  return task;
};

const update = (id, updates) => {
  const task = findById(id);

  if (!task) {
    return null;
  }

  Object.assign(task, updates);
  return task;
};

const remove = (id) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return false;
  }

  tasks.splice(taskIndex, 1);
  return true;
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
