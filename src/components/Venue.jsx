import { Reveal, SectionHeading, SmartImage } from './Decorations';
import { weddingData } from '../data/weddingData';

const mapsUrl =
  weddingData.googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${weddingData.venue}, ${weddingData.address}`
  )}`;

export default function Venue({ t, lang }) {
  return (
    <section className="section venue-section" id="venue">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow={t.venue.eyebrow} title={t.venue.heading} lang={lang} />
        </Reveal>

        <Reveal delay={120}>
          <div className="venue-card">
            <div className="venue-card__media">
              <SmartImage
                src={weddingData.venueImage}
                alt={weddingData.venue}
                className="venue-card__image"
                loading="lazy"
              />
              <span className="venue-card__frame" aria-hidden="true" />
            </div>

            <div className="venue-card__body">
              <span className="venue-card__icon" aria-hidden="true">
                <i className="bi bi-geo-alt" />
              </span>
              <p className={`venue-card__label ${lang === 'km' ? 'km-text' : ''}`}>
                {t.venue.venueLabel}
              </p>
              <h3 className="venue-card__name">{weddingData.venue}</h3>
              <div className="venue-card__divider" aria-hidden="true" />
              <p className={`venue-card__address-label ${lang === 'km' ? 'km-text' : ''}`}>
                {t.venue.addressLabel}
              </p>
              <p className="venue-card__address">{weddingData.address}</p>

              <a
                className="btn btn-luxury venue-card__button"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-map" aria-hidden="true" />
                <span>{t.venue.directions}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
