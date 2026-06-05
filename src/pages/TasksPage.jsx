import React from 'react';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import Progress from '../components/Progress';

const TasksPage = () => (
  <div className="tasks-page">
    <h1>Список задач</h1>
    <TaskInput />
    <Progress />
    <TaskList />
  </div>
);

export default TasksPage;
