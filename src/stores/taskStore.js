import { makeAutoObservable } from 'mobx';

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

class TaskStore {
  tasks = [];

  constructor() {
    makeAutoObservable(this);
    this.tasks = loadTasks();
  }

  addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    this.tasks.push({
      id: generateId(),
      text: trimmed,
      done: false,
    });
    this.saveToLocalStorage();
  }

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.done = !task.done;
      this.saveToLocalStorage();
    }
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToLocalStorage();
  }

  getTaskById(id) {
    return this.tasks.find(t => t.id === id);
  }

  get completedCount() {
    return this.tasks.filter(t => t.done).length;
  }

  get totalCount() {
    return this.tasks.length;
  }

  saveToLocalStorage() {
    saveTasks(this.tasks);
  }
}

const taskStore = new TaskStore();
export default taskStore;
