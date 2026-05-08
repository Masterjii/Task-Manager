import { useCallback, useEffect, useMemo, useState } from 'react';

import { createTask, deleteTask, getTasks, updateTaskStatus } from '../api/tasksApi';
import { FILTERS, TASK_STATUS } from '../constants/taskConstants';

function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState(FILTERS.ALL);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingTaskIds, setUpdatingTaskIds] = useState([]);
  const [deletingTaskIds, setDeletingTaskIds] = useState([]);
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const taskData = await getTasks();
      setTasks(taskData || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const filteredTasks = useMemo(() => {
    if (activeFilter === FILTERS.ALL) {
      return tasks;
    }

    return tasks.filter((task) => task.status === activeFilter);
  }, [activeFilter, tasks]);

  const taskCounts = useMemo(() => ({
    [FILTERS.ALL]: tasks.length,
    [TASK_STATUS.COMPLETED]: tasks.filter((task) => task.status === TASK_STATUS.COMPLETED).length,
    [TASK_STATUS.PENDING]: tasks.filter((task) => task.status === TASK_STATUS.PENDING).length
  }), [tasks]);

  const addTask = useCallback(async (taskName, status) => {
    setIsSubmitting(true);
    setError('');

    try {
      const task = await createTask({ taskName, status });
      setTasks((currentTasks) => [task, ...currentTasks]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const toggleTaskStatus = useCallback(async (task) => {
    setError('');
    setUpdatingTaskIds((currentIds) => [...currentIds, task.id]);

    try {
      const updatedTask = await updateTaskStatus(task.id);
      setTasks((currentTasks) => currentTasks.map((item) => (
        item.id === updatedTask.id ? updatedTask : item
      )));
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingTaskIds((currentIds) => currentIds.filter((id) => id !== task.id));
    }
  }, []);

  const removeTask = useCallback(async (taskId) => {
    setError('');
    setDeletingTaskIds((currentIds) => [...currentIds, taskId]);

    try {
      await deleteTask(taskId);
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingTaskIds((currentIds) => currentIds.filter((id) => id !== taskId));
    }
  }, []);

  return {
    activeFilter,
    deletingTaskIds,
    error,
    filteredTasks,
    isLoading,
    isSubmitting,
    taskCounts,
    updatingTaskIds,
    addTask,
    loadTasks,
    removeTask,
    setActiveFilter,
    toggleTaskStatus
  };
}

export default useTasks;
