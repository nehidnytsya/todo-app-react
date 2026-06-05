import React from 'react';
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';
import taskStore from '../stores/taskStore';

const TaskItem = observer(({ task }) => {
  const navigate = useNavigate();

  const handleToggle = (e) => {
    e.stopPropagation();
    taskStore.toggleTask(task.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    taskStore.deleteTask(task.id);
  };

  const handleNavigate = () => {
    navigate(`/task/${task.id}`);
  };

  return (
    <li className={task.done ? 'done' : ''}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={handleToggle}
        onClick={(e) => e.stopPropagation()}
      />
      <span className="task-text" onClick={handleNavigate}>
        {task.text}
      </span>
      <button className="delete-btn" onClick={handleDelete}>
        ✕
      </button>
    </li>
  );
});

export default TaskItem;
