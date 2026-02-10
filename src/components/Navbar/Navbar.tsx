import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.scss';

const Navbar: React.FC = () => {
  return (
    <header className={styles.nav}>
      <nav>
        <NavLink to="/by-date" className={styles.link}>BY DATE</NavLink>
        <NavLink to="/" className={styles.link}>TODAY</NavLink>
        <NavLink to="/since" className={styles.link}>SINCE</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
