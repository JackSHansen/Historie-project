import React, { useEffect, useState } from 'react';
import EventList from '../EventList/EventList';
import styles from './Since.module.scss';

const Since: React.FC = () => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const [sinceYear, setSinceYear] = useState<number>(1947);
  const [allEvents, setAllEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://history.muffinlabs.com/date/${month}/${day}`)
      .then(r => r.json())
      .then(data => setAllEvents(data.data.Events || []))
      .finally(() => setLoading(false));
  }, [month, day]);

  const filtered = allEvents.filter(ev => {
    const y = Number(ev.year);
    return !isNaN(y) && y >= sinceYear;
  });

  return (
    <div className={styles.wrap}>
      <h1>SINCE: {sinceYear}</h1>
      <div className={styles.controls}>
        <input type="number" value={sinceYear} onChange={e => setSinceYear(Number(e.target.value || 0))} min={-3000} />
      </div>
      {loading ? <p>Loading...</p> : <EventList items={filtered} />}
    </div>
  );
};

export default Since;
