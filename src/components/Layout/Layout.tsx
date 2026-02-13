import React, { useEffect, useState } from 'react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import BackToTop from '../BackToTop/BackToTop';
import styles from './Layout.module.scss';

// Layout: håndterer tema og rammer indholdet
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Læs/sæt initialt tema fra localStorage
  const [theme, setTheme] = useState<'dark'|'light'>(() => (localStorage.getItem('theme') as 'dark'|'light') || 'dark');

  // Opdater body-klassen og gem tema
  useEffect(() => {
    document.body.classList.remove('dark','light');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className={styles.app}>
      {/* Tema-knap fast øverst */}
      <ThemeToggle theme={theme} setTheme={setTheme} />
      {/* Siderendering */}
      <main className={styles.main}>{children}</main>
      {/* Tilbage til top-knap */}
      <BackToTop />
    </div>
  );
};

export default Layout;
