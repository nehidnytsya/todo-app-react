import React from 'react';
import { observer } from 'mobx-react-lite';
import { useParams, Link } from 'react-router-dom';
import taskStore from '../stores/taskStore';

const TaskDetailPage = observer(() => {
  const { id } = useParams();
  const task = taskStore.getTaskById(parseInt(id, 10));

  if (!task) {
    return (
      <div className="task-detail">
        <h2>Задачу не знайдено</h2>
        <Link to="/tasks">← Повернутися до списку задач</Link>
      </div>
    );
  }

  return (
    <div className="task-detail">
      <h1>{task.text}</h1>
      <div className="task-info">
        <p>
          <strong>Статус:</strong>{' '}
          <span className={task.done ? 'status-done' : 'status-pending'}>
            {task.done ? ' Виконано' : ' Не виконано'}
          </span>
        </p>
        <p>
          <strong>ID:</strong> {task.id}
        </p>
      </div>
      <Link to="/tasks">← Повернутися до списку задач</Link>
    </div>
  );
});

export default TaskDetailPage;
