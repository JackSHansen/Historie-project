import React, { useEffect, useState } from 'react';
import EventList from '../EventList/EventList';
import styles from './ByDate.module.scss';
import todayStyles from '../Today/Today.module.scss';
import Navbar from '../Navbar/Navbar';

// Side: søg begivenheder på en specifik dato
const ByDate: React.FC = () => {
  // Initier med dagens dato (ISO)
  const todayISO = new Date().toISOString().slice(0,10);
  const [date, setDate] = useState<string>(todayISO);

  // State: resultater og indlæsningsstatus
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  // Hent data for valgt dato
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

  // Hent ved ændring af dato
  useEffect(() => { fetchFor(date); }, [date]);

  // Hjælper til visning af dd/mm
  const padded = (n: number) => n.toString().padStart(2, '0');
  const dt = new Date(date);
  const day = dt.getDate();
  const month = dt.getMonth() + 1;

  return (
    <div className={styles.wrap}>
      {/* Hero med klikbar dato til inline redigering */}
      <div className={todayStyles.hero}>
        <div className={todayStyles.banner}>
          <span className={todayStyles['corner-left']} />
          <span className={todayStyles['corner-right']} />
          <h1 className={todayStyles.bannerTitle}>
            ON{' '}
            {editing ? (
              <input
                className={todayStyles.inlineInput}
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                onBlur={() => setEditing(false)}
                onKeyDown={e => {
                  if (e.key === 'Escape') setEditing(false);
                  if (e.key === 'Enter') setEditing(false);
                }}
                autoFocus
              />
            ) : (
              <button
                className={todayStyles.dateBtn}
                onClick={() => setEditing(true)}
                title="Click to change date"
              >
                {padded(day)}/{padded(month)}
              </button>
            )}
          </h1>
          <p className={todayStyles.bannerSub}>Search historical events for a specific date</p>
        </div>
      </div>

      {/* Navigation under hero */}
      <Navbar />

      {/* Tidslinje med resultater for valgt dato */}
      <section className={todayStyles.timeline}>
        {loading ? <p className={styles.loading}>Loading...</p> : <EventList items={events} />}
      </section>
    </div>
  );
};

export default ByDate;
