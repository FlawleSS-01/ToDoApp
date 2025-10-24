import React from 'react';
import styles from './Filter.module.css';

function Filter({ filter, setFilter }) {
  return (
    <div className={styles.filter}>
      <button onClick={() => setFilter('all')}>Все</button>
      <button onClick={() => setFilter('active')}>Активные</button>
      <button onClick={() => setFilter('completed')}>Выполненные</button>
    </div>
  );
}

export default Filter;
