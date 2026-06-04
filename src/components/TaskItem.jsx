import React from 'react';
import { useNavigate } from 'react-router-dom';

const TaskItem = ({ task, onToggle, onDelete }) => {
  const navigate = useNavigate();

  const handleToggle = (e) => {
    e.stopPropagation();
    onToggle(task.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(task.id);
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
};

export default TaskItem;
