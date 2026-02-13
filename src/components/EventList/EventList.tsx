import React, { useEffect, useRef, useState } from 'react';
import EventItem from '../EventItem/EventItem';
import styles from './EventList.module.scss';

type EventType = { year: string; text: string; links?: { title:string; link:string }[] };

// Liste med lazy-load (IntersectionObserver) og timeline-rækker
const EventList: React.FC<{ items: EventType[] }> = ({ items }) => {
  // Batchvisning for performance
  const BATCH = 10;
  const [visibleCount, setVisibleCount] = useState(BATCH);
  const sentinel = useRef<HTMLDivElement | null>(null);

  // Nulstil visning ved nye data
  useEffect(() => {
    setVisibleCount(BATCH);
  }, [items]);

  // Observer: øg antal synlige items når man scroller ned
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
      {/* Skiftevis venstre/højre placering for timeline */}
      {items.slice(0, visibleCount).map((it, idx) => (
        <div
          key={idx}
          className={`${styles.timelineRow} ${idx % 2 === 0 ? styles.left : styles.right}`}
        >
          <EventItem ev={it} />
        </div>
      ))}
      {/* Sentinel til lazy-load */}
      <div ref={sentinel} style={{ height: 1 }} />
      {/* Indlæsningsindikator for flere items */}
      {visibleCount < items.length && <p className={styles.loading}>Loading more...</p>}
    </section>
  );
};

export default EventList;
