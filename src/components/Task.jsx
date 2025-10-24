import React from 'react';
import styles from './Task.module.css';

function Task({ task, onToggle, onDelete }) {
  return (
    <div className={`${styles.task} ${task.completed ? styles.completed : ''}`}>
      <span onClick={() => onToggle(task.id)}>{task.text}</span>
      <button onClick={() => onDelete(task.id)}>Удалить</button>
    </div>
  );
}

export default Task;
