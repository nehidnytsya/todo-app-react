import React from 'react';
import { observer } from 'mobx-react-lite';
import TaskItem from './TaskItem';
import taskStore from '../stores/taskStore';

const TaskList = observer(() => (
  <ul id="taskList">
    {taskStore.tasks.map((task) => (
      <TaskItem key={task.id} task={task} />
    ))}
  </ul>
));

export default TaskList;
