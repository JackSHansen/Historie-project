import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import BackToTop from '../BackToTop/BackToTop';
import styles from './Layout.module.scss';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark'|'light'>(() => (localStorage.getItem('theme') as 'dark'|'light') || 'dark');
  useEffect(() => {
    document.body.classList.remove('dark','light');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  return (
    <div className={styles.app}>
      <Navbar />
      <ThemeToggle theme={theme} setTheme={setTheme} />
      <main className={styles.main}>{children}</main>
      <BackToTop />
    </div>
  );
};

export default Layout;
