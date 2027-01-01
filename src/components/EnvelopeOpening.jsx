
import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

const firstInitial = weddingData.groom?.[0] || 'D';
const secondInitial = weddingData.bride?.[0] || 'S';

/**
 * Full-screen luxury envelope experience shown before the invitation.
 * Phases: idle -> seal -> flap -> card -> fade -> done (unmounted by App).
 */
export default function EnvelopeOpening({ t, lang, guestName, onStart, onComplete, onFinished }) {
  const [phase, setPhase] = useState('idle');
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const schedule = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const openEnvelope = () => {
    if (phase !== 'idle') return;

    // Called synchronously inside the click/tap gesture so music can start.
    onStart?.();

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setPhase('fade');
      onComplete?.();
      schedule(() => {
        setPhase('done');
        onFinished?.();
      }, 150);
      return;
    }

    setPhase('seal');
    schedule(() => setPhase('flap'), 420);
    schedule(() => setPhase('card'), 1150);
    schedule(() => {
      setPhase('fade');
      onComplete?.();
    }, 2350);
    schedule(() => {
      setPhase('done');
      onFinished?.();
    }, 3200);
  };

  const isOpened = phase !== 'idle';

  return (
    <div
      className={`envelope-overlay envelope-overlay--${phase} ${lang === 'km' ? 'km-text' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t.envelope.youAreInvited}
    >
      <div className="envelope-content">
        {guestName && (
          <div className={`envelope-guest ${lang === 'km' ? 'km-text' : ''}`}>
            <span className="envelope-guest__label">
              {lang === 'km' ? 'សូមគោរពអញ្ជើញ' : 'Cordially Invited'}
            </span>
            <p className="envelope-guest__name">{guestName}</p>
          </div>
        )}

        <div className="envelope-stage" aria-hidden={isOpened ? 'true' : undefined}>
          <div className="envelope-float">
            <div className="envelope" aria-hidden="true">
              <span className="envelope__back" />

              {/* Invitation card revealed as the envelope opens */}
              <span className="envelope__letter">
                <span className="envelope__letter-inner">
                  <span className="envelope__letter-rule" />
                  <span className="envelope__letter-monogram">{weddingData.initials}</span>
                  <span className="envelope__letter-names">
                    {weddingData.groom} <em>&amp;</em> {weddingData.bride}
                  </span>
                  <span className="envelope__letter-date">{weddingData.weddingDate}</span>
                  <span className="envelope__letter-rule" />
                </span>
              </span>

              <span className="envelope__front">
                <span className="envelope__pocket envelope__pocket--left" />
                <span className="envelope__pocket envelope__pocket--right" />
                <span className="envelope__pocket envelope__pocket--bottom" />
              </span>

              <span className="envelope__flap envelope__flap--top">
                <span className="envelope__flap-face" />
              </span>

              <button
                type="button"
                className="envelope__seal"
                onClick={openEnvelope}
                disabled={isOpened}
                aria-label={t.envelope.tapToOpen}
              >
                <span className="envelope__seal-outer">
                  <svg className="envelope__seal-wreath" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />
                    <path
                      d="M50 13 C36 16 24 27 20 42 C26 36 32 32 38 30 M50 13 C64 16 76 27 80 42 C74 36 68 32 62 30 M20 58 C24 73 36 84 50 87 C42 82 36 77 32 71 M80 58 C76 73 64 84 50 87 C58 82 64 77 68 71"
                      stroke="currentColor"
                      strokeWidth="0.95"
                      strokeLinecap="round"
                      opacity="0.55"
                    />
                  </svg>
                  <span className="envelope__seal-inner">
                    <span className="envelope__seal-monogram" aria-hidden="true">
                      <span className="envelope__seal-first">{firstInitial}</span>
                      <span className="envelope__seal-second">{secondInitial}</span>
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        <p className="envelope-prompt" aria-live="polite">
          {isOpened ? t.envelope.opening : t.envelope.tapToOpen}
        </p>
      </div>
    </div>
  );
}
