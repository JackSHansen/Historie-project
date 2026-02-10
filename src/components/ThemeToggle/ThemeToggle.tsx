import React from 'react';
import styles from './ThemeToggle.module.scss';

const ThemeToggle: React.FC<{ theme: string; setTheme: (t: 'dark'|'light') => void }> = ({ theme, setTheme }) => {
  return (
    <div className={styles.toggle}>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </div>
  );
};

export default ThemeToggle;
