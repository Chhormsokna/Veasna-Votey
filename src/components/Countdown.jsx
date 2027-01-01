import { useEffect, useState } from 'react';
import { EditorialMonogram, Reveal, SmartImage } from './Decorations';
import { weddingData } from '../data/weddingData';

const targetTime = new Date(weddingData.weddingDateTime).getTime();

function getRemaining() {
  const diff = Math.max(0, targetTime - Date.now());
  return {
    finished: diff === 0,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) %  60),
  };
}

export default function Countdown({ t, lang }) {
  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const interval = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: t.countdown.days, value: remaining.days },
    { label: t.countdown.hours, value: remaining.hours },
    { label: t.countdown.minutes, value: remaining.minutes },
    { label: t.countdown.seconds, value: remaining.seconds },
  ];

  return (
    <section className="countdown-section" id="countdown" aria-label={t.countdown.heading}>
      <div className="countdown-media" aria-hidden="true">
        <SmartImage src={weddingData.countdownImage || weddingData.coupleImage} alt="" className="countdown-media__image" loading="lazy" />
        <div className="countdown-media__overlay" />
      </div>

      <div className="container countdown-inner">
        <Reveal>
          <EditorialMonogram className="countdown-editorial-monogram" />
          <h2 className={`countdown-heading ${lang === 'km' ? 'km-text' : ''}`}>
            {lang === 'km' ? t.countdown.heading : 'Time left until our wedding'}
          </h2>
        </Reveal>

        <Reveal delay={120}>
          {remaining.finished ? (
            <div className="countdown-special" role="status">
              <p className={`countdown-special__title ${lang === 'km' ? 'km-text' : ''}`}>
                {t.countdown.specialDay}
              </p>
              <p className={`countdown-special__sub ${lang === 'km' ? 'km-text' : ''}`}>
                {t.countdown.specialDaySub}
              </p>
            </div>
          ) : (
            <div className="countdown-editorial-grid" aria-live="off">
              {units.map((unit) => (
                <div className="countdown-editorial-unit" key={unit.label}>
                  <span className="countdown-editorial-unit__value" key={unit.value}>
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className={`countdown-editorial-unit__label ${lang === 'km' ? 'km-text' : ''}`}>
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
