import { EditorialMonogram, Reveal } from './Decorations';
import { weddingData } from '../data/weddingData';

export default function InvitationSection({ t, lang, guestName }) {
  return (
    <section className="section invitation-section" id="invitation">
      <div className="container invitation-inner">
        <Reveal>
          <article className="letterpress-card">
            {/* Double debossed frame with inverted-scallop corners */}
            <div className="letterpress-card__border letterpress-card__border--outer" aria-hidden="true">
              <span className="lp-corner lp-corner--tl" />
              <span className="lp-corner lp-corner--tr" />
              <span className="lp-corner lp-corner--bl" />
              <span className="lp-corner lp-corner--br" />
            </div>
            <div className="letterpress-card__border letterpress-card__border--inner" aria-hidden="true">
              <span className="lp-corner lp-corner--tl" />
              <span className="lp-corner lp-corner--tr" />
              <span className="lp-corner lp-corner--bl" />
              <span className="lp-corner lp-corner--br" />
            </div>

            <div className="letterpress-card__content">
              <EditorialMonogram className="letterpress-card__monogram" />

              {guestName && (
                <p className={`letterpress-card__guest ${lang === 'km' ? 'km-text' : ''}`}>
                  {lang === 'km' ? `សូមគោរពអញ្ជើញ ${guestName}` : `Dear ${guestName},`}
                </p>
              )}

              <p className={`letterpress-card__eyebrow ${lang === 'km' ? 'km-text' : ''}`}>
                {lang === 'km'
                  ? t.invitation.khmerMessage
                  : 'TOGETHER WITH THEIR FAMILIES'}
              </p>

              <div className="letterpress-card__names">
                <h2 className="letterpress-card__name">{weddingData.groom}</h2>
                <span className="letterpress-card__and">and</span>
                <h2 className="letterpress-card__name">{weddingData.bride}</h2>
              </div>

              <p className={`letterpress-card__invite ${lang === 'km' ? 'km-text' : ''}`}>
                {lang === 'km' ? (
                  t.invitation.khmerClosing
                ) : (
                  <>
                    REQUEST THE PLEASURE OF YOUR COMPANY
                    <br />
                    AT THE CELEBRATION OF THEIR MARRIAGE
                  </>
                )}
              </p>

              <div className="letterpress-card__rule" aria-hidden="true" />

              <p className="letterpress-card__date">{weddingData.weddingDate}</p>
              <p className="letterpress-card__time">
                {lang === 'km' ? 'វេលាម៉ោង 08:00 ព្រឹក' : "AT EIGHT O'CLOCK IN THE MORNING"}
              </p>

              <p className="letterpress-card__venue">{weddingData.venue}</p>
              <p className="letterpress-card__address">{weddingData.address}</p>

              <div className="letterpress-card__rule" aria-hidden="true" />

              <p className="letterpress-card__footer-label">
                {lang === 'km' ? 'ពិធីជប់លៀងភ្ញៀវកិត្តិយស' : 'RECEPTION'}
              </p>
              <p className="letterpress-card__footer-sub">
                {lang === 'km' ? weddingData.venue : 'AT THE HOME OF THE BRIDE'}
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
