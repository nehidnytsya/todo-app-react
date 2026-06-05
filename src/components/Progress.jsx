import React from 'react';
import { observer } from 'mobx-react-lite';
import taskStore from '../stores/taskStore';

const Progress = observer(() => (
  <div className="progress">
    Виконано {taskStore.completedCount} з {taskStore.totalCount}
  </div>
));

export default Progress;
