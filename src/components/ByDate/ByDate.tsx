import React, { useEffect, useState } from 'react';
import EventList from '../EventList/EventList';
import styles from './ByDate.module.scss';
import todayStyles from '../Today/Today.module.scss';

const ByDate: React.FC = () => {
  const todayISO = new Date().toISOString().slice(0,10);
  const [date, setDate] = useState<string>(todayISO);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchFor = (d: string) => {
    const dt = new Date(d);
    const m = dt.getMonth() + 1;
    const day = dt.getDate();
    setLoading(true);
    fetch(`https://history.muffinlabs.com/date/${m}/${day}`)
      .then(r => r.json())
      .then(data => setEvents(data.data.Events || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchFor(date); }, [date]);

  const padded = (n: number) => n.toString().padStart(2, '0');
  const dt = new Date(date);
  const day = dt.getDate();
  const month = dt.getMonth() + 1;

  return (
    <div className={styles.wrap}>
      <div className={todayStyles.hero}>
        <div className={todayStyles.banner}>
          <span className={todayStyles['corner-left']} />
          <span className={todayStyles['corner-right']} />
          <h1 className={todayStyles.bannerTitle}>
            ON: <span className={todayStyles.date}>{padded(day)}/{padded(month)}</span>
          </h1>
          <p className={todayStyles.bannerSub}>Search historical events for a specific date</p>
        </div>
      </div>

      <div className={styles.controls}>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <section className={todayStyles.timeline}>
        {loading ? <p className={styles.loading}>Loading...</p> : <EventList items={events} />}
      </section>
    </div>
  );
};

export default ByDate;
