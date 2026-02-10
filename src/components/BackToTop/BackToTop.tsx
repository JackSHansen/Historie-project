import React, { useState, useEffect } from 'react';
import styles from './BackToTop.module.scss';

const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return visible ? (
    <button className={styles.btn} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
  ) : null;
};

export default BackToTop;
