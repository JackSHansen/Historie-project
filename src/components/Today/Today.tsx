import React, { useEffect, useState } from 'react';
import EventList from '../EventList/EventList';
import styles from './Today.module.scss';
import bg from '../../assets/Baggrunds billede.jpg'; 

const Today: React.FC = () => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://history.muffinlabs.com/date/${month}/${day}`)
      .then(r => r.json())
      .then(data => {
        setEvents(data.data.Events || []);
        setLoading(false);
      }).catch(() => setLoading(false));
  }, [month, day]);

  const padded = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className={styles.wrap}>
      <div
        className={styles.hero}
        style={{
          backgroundImage: `url(${bg})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
        }}
      >
        <div className={styles.banner}>
          <span className={styles['corner-left']} />
          <span className={styles['corner-right']} />
          <h1 className={styles.bannerTitle}>
            ON: <span className={styles.date}>{padded(day)}/{padded(month)}</span>
          </h1>
          <p className={styles.bannerSub}>
            What happened on this day — historical events, births and deaths through time
          </p>
        </div>
      </div>

      <section className={styles.timeline}>
        {loading ? <p className={styles.loading}>Loading...</p> : <EventList items={events} />}
      </section>
    </div>
  );
};

export default Today;
