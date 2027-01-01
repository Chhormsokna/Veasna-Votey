import { weddingData } from '../data/weddingData';

export default function Footer({ t, lang }) {
  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer" id="thank-you">
      <div className="container footer__content">
        <p className="footer__monogram">{weddingData.initials}</p>
        <div className="footer__rule" aria-hidden="true" />
        <h2 className={`footer__thank-you ${lang === 'km' ? 'km-text' : ''}`}>
          {t.footer.thankYou}
        </h2>
        <p className={`footer__subtitle ${lang === 'km' ? 'km-text' : ''}`}>
          {t.footer.forCelebrating}
        </p>
        <p className="footer__names">
          {weddingData.groom} <span>&amp;</span> {weddingData.bride}
        </p>
        <p className="footer__date">{weddingData.weddingDate}</p>

        <button type="button" className="footer__top" onClick={backToTop}>
          <i className="bi bi-arrow-up" aria-hidden="true" />
          <span className={lang === 'km' ? 'km-text' : ''}>{t.footer.backToTop}</span>
        </button>
      </div>
    </footer>
  );
}
