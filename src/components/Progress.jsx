import React from 'react';

const Progress = ({ completed, total }) => (
  <div className="progress">
    Виконано {completed} з {total}
  </div>
);

export default Progress;
