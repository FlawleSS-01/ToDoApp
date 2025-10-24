import React, { useState } from 'react';
import styles from './TaskForm.module.css';

function TaskForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите задачу"
        className={styles.input}
      />
      <button type="submit" className={styles.button}>Добавить задачу</button>
    </form>
  );
}

export default TaskForm;
