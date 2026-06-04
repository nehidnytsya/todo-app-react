import React from 'react';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import Progress from '../components/Progress';

const TasksPage = ({ tasks, addTask, toggleTask, deleteTask, progress }) => (
  <div className="tasks-page">
    <h1>Список задач</h1>
    <TaskInput onAddTask={addTask} />
    <Progress completed={progress.completed} total={progress.total} />
    <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
  </div>
);

export default TasksPage;
