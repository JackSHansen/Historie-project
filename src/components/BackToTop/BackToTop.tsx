import React, { useState, useEffect } from 'react';
import styles from './BackToTop.module.scss';

// Viser en knap når man scroller ned, der springer til toppen
const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  // Lyt til scroll for at togg­le synlighed
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth scroll til top ved klik
  return visible ? (
    <button className={styles.btn} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
  ) : null;
};

export default BackToTop;
