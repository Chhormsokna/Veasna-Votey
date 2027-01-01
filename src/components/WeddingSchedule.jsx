import { Reveal, WeddingRingsIcon } from './Decorations';
import { weddingData } from '../data/weddingData';

const mapsUrl =
  weddingData.googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${weddingData.venue}, ${weddingData.address}`
  )}`;

export default function WeddingSchedule({ t, lang }) {
  return (
    <section className="section schedule-section" id="schedule">
      <div className="container schedule-editorial-wrap">
        <Reveal>
          <div className="schedule-editorial-header">
            <h2 className={`schedule-editorial-title ${lang === 'km' ? 'km-text' : ''}`}>
              {lang === 'km' ? t.schedule.heading : 'TIMING'}
            </h2>
            <WeddingRingsIcon className="schedule-rings-icon" />
          </div>
        </Reveal>

        <div className="schedule-editorial-list">
          {weddingData.events.map((event, index) => (
            <Reveal key={`${event.time}-${index}`} delay={Math.min(index * 70, 280)}>
              <article className="schedule-editorial-item">
                <p className="schedule-editorial-item__time">{event.time}</p>
                <h3 className={`schedule-editorial-item__title ${lang === 'km' ? 'km-text' : ''}`}>
                  {event.title[lang]}
                </h3>
                <p className="schedule-editorial-item__venue">{weddingData.venue}</p>
                <p className="schedule-editorial-item__address">{weddingData.address}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="schedule-editorial-map">
            <a
              className="schedule-editorial-item__map"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.venue.directions === 'GET DIRECTIONS' ? 'VIEW MAP' : t.venue.directions}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
