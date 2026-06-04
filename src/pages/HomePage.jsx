import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => (
  <div className="home-page">
    <h1>Ласкаво просимо до Todo App</h1>
    <p>Керуйте своїми задачами легко та ефективно</p>
    <Link to="/tasks">
      <button>Перейти до списку задач</button>
    </Link>
  </div>
);

export default HomePage;
