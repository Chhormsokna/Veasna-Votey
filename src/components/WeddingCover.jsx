import { EditorialMonogram, SmartImage } from './Decorations';
import { weddingData } from '../data/weddingData';

export default function WeddingCover({ t, lang }) {
  const scrollToInvitation = () => {
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="top" aria-label="Wedding cover">
      <div className="hero__media">
        <SmartImage
          src={weddingData.coverImage || weddingData.coupleImage}
          alt={`${weddingData.groom} and ${weddingData.bride} wedding portrait`}
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <p className={`hero__eyebrow ${lang === 'km' ? 'km-text' : ''}`}>
          {lang === 'km' ? t.hero.togetherWithFamilies : 'Save the Date'}
        </p>

        <EditorialMonogram className="hero__monogram" />

        <div className="hero__divider" aria-hidden="true">
          <span className="hero__divider-line" />
          <span className="hero__divider-dot" />
          <span className="hero__divider-line" />
        </div>

        <h1 className="hero__names">
          <span className="hero__name">{weddingData.groom}</span>
          <span className="hero__ampersand">&amp;</span>
          <span className="hero__name">{weddingData.bride}</span>
        </h1>

        <p className="hero__date">{weddingData.weddingDate}</p>

        <button
          type="button"
          className="hero__scroll"
          onClick={scrollToInvitation}
          aria-label={t.hero.scrollDown}
        >
          <span className="hero__scroll-label">{t.hero.scrollDown}</span>
          <i className="bi bi-chevron-down" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
