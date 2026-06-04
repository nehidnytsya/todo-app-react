import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TasksPage from './pages/TasksPage';
import TaskDetailPage from './pages/TaskDetailPage';
import useTasks from './hooks/useTasks';
import './App.css';

function App() {
  const { tasks, addTask, toggleTask, deleteTask, getTaskById, progress } =
    useTasks();

  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">Головна</Link>
          <Link to="/tasks">Задачі</Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/tasks"
            element={
              <TasksPage
                tasks={tasks}
                addTask={addTask}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
                progress={progress}
              />
            }
          />
          <Route
            path="/task/:id"
            element={<TaskDetailPage getTaskById={getTaskById} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
