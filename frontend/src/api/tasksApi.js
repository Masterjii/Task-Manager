const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || 'Something went wrong. Please try again.');
  }

  return payload?.data;
};

export const getTasks = () => request('/tasks');

export const createTask = (task) => request('/tasks', {
  method: 'POST',
  body: JSON.stringify(task)
});

export const updateTaskStatus = (taskId, status) => request(`/tasks/${taskId}`, {
  method: 'PUT',
  body: JSON.stringify(status ? { status } : {})
});

export const deleteTask = (taskId) => request(`/tasks/${taskId}`, {
  method: 'DELETE'
});
