import React from 'react';
import Task from './Task';
import styles from './TaskList.module.css';

function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div className={styles.taskList}>
      {tasks.map(task => (
        <Task key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
