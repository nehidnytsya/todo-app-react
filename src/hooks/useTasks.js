import { useState, useEffect, useCallback } from 'react';

const loadTasks = () => {
  try {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const generateId = () => Date.now() + Math.floor(Math.random() * 1000);


const useTasks = () => {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: generateId(), text: trimmed, done: false },
    ]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getTaskById = useCallback(
    (id) => tasks.find((t) => t.id === id),
    [tasks]
  );

  const progress = {
    total: tasks.length,
    completed: tasks.filter((t) => t.done).length,
  };

  return { tasks, addTask, toggleTask, deleteTask, getTaskById, progress };
};

export default useTasks;
