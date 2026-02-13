import React from 'react';
import styles from './ThemeToggle.module.scss';

// Knap: skifter mellem dark/light ved at opdatere body-klassen
const ThemeToggle: React.FC<{ theme: 'dark'|'light'; setTheme: (t: 'dark'|'light') => void }> = ({ theme, setTheme }) => {
  return (
    <div className={styles.toggle}>
      {/* Skifter tema og opdaterer lokal lagring via Layout */}
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
    </div>
  );
};

export default ThemeToggle;
