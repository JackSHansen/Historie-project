import React, { useEffect, useRef, useState } from 'react';
import EventItem from '../EventItem/EventItem';
import styles from './EventList.module.scss';

type EventType = { year: string; text: string; links?: { title:string; link:string }[] };

const EventList: React.FC<{ items: EventType[] }> = ({ items }) => {
  const BATCH = 10;
  const [visibleCount, setVisibleCount] = useState(BATCH);
  const sentinel = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleCount(BATCH);
  }, [items]);

  useEffect(() => {
    if (!sentinel.current) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && visibleCount < items.length) {
          setVisibleCount(c => Math.min(items.length, c + BATCH));
        }
      });
    }, { rootMargin: '200px' });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [items.length, visibleCount]);

  return (
    <section className={styles.list}>
      {items.slice(0, visibleCount).map((it, idx) => <EventItem key={idx} ev={it} />)}
      <div ref={sentinel} style={{ height: 1 }} />
      {visibleCount < items.length && <p className={styles.loading}>Loading more...</p>}
    </section>
  );
};

export default EventList;
