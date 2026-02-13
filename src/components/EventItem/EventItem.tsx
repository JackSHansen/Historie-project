import React from 'react';
import styles from './EventItem.module.scss';

// Enkelt event-kort med år, tekst og link (første kilde)
const EventItem: React.FC<{ ev: { year: string; text: string; links?: { title:string; link:string }[] } }> = ({ ev }) => {
  // Udtræk første link (fallback til url-felt)
  const url = ev.links && ev.links[0] ? ev.links[0].link || (ev.links[0] as any).url : undefined;

  return (
    <article className={styles.item}>
      <h4 className={styles.year}>YEAR: {ev.year}</h4>
      <p className={styles.text}>{ev.text}</p>
      {/* Vis ekstern kilde hvis tilgængelig */}
      {url && <a className={styles.read} href={url} target="_blank" rel="noreferrer">Read more</a>}
    </article>
  );
};

export default EventItem;
