import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import taskStore from '../stores/taskStore';

const TaskInput = observer(() => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    taskStore.addTask(value);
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
});

export default TaskInput;
