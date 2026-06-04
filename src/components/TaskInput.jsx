import React, { useState } from 'react';

const TaskInput = ({ onAddTask }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(value);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Введіть задачу..."
      />
      <button type="submit">Додати</button>
    </form>
  );
};

export default TaskInput;
