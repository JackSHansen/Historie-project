import React, { useEffect, useState } from 'react';
import EventList from '../EventList/EventList';
import styles from './Since.module.scss';
import todayStyles from '../Today/Today.module.scss';
import Navbar from '../Navbar/Navbar';

// Side: filterer dagens begivenheder fra et givet år og fremefter
const Since: React.FC = () => {
  // Dagens dato til API-opslag
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  // State: valgt år, alle begivenheder og indlæsning
  const [sinceYear, setSinceYear] = useState<number>(1947);
  const [allEvents, setAllEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // UI: inline redigering af år direkte i hero
  const [editing, setEditing] = useState(false);
  const [tempYear, setTempYear] = useState<string>(String(sinceYear));

  // Hent alle dagens begivenheder
  useEffect(() => {
    setLoading(true);
    fetch(`https://history.muffinlabs.com/date/${month}/${day}`)
      .then(r => r.json())
      .then(data => setAllEvents(data.data.Events || []))
      .finally(() => setLoading(false));
  }, [month, day]);

  // Filter: kun begivenheder fra sinceYear og op
  const filtered = allEvents.filter(ev => {
    const y = Number(ev.year);
    return !isNaN(y) && y >= sinceYear;
  });

  // Rediger/commit år i hero
  const startEdit = () => {
    setTempYear(String(sinceYear));
    setEditing(true);
  };
  const commit = () => {
    const v = Number(tempYear);
    if (!isNaN(v)) setSinceYear(v);
    setEditing(false);
  };
  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') commit();
    if (e.key === 'Escape') setEditing(false);
  };

  return (
    <div className={styles.wrap}>
      {/* Hero med inline år-redigering */}
      <div className={todayStyles.hero}>
        <div className={todayStyles.banner}>
          <span className={todayStyles['corner-left']} />
          <span className={todayStyles['corner-right']} />
          <h1 className={todayStyles.bannerTitle}>
            SINCE: {editing ? (
              <input
                className={todayStyles.inlineInput}
                type="number"
                min={-3000}
                value={tempYear}
                onChange={e => setTempYear(e.target.value)}
                onBlur={commit}
                onKeyDown={onKeyDown}
                autoFocus
              />
            ) : (
              <button
                className={todayStyles.dateBtn}
                onClick={startEdit}
                title="Click to change year"
              >
                {sinceYear}
              </button>
            )}
          </h1>
          <p className={todayStyles.bannerSub}>
            What happened on this day — Enter a year directly in the header to filter events
          </p>
        </div>
      </div>

      {/* Navigation under hero */}
      <Navbar />

      {/* Tidslinje med filtrerede begivenheder */}
      <section className={todayStyles.timeline}>
        {loading ? <p>Loading...</p> : <EventList items={filtered} />}
      </section>
    </div>
  );
};

export default Since;
