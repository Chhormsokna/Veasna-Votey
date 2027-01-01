import { useEffect, useState } from 'react';
import { weddingData } from '../data/weddingData';

const NAV_ITEMS = [
  { href: '#invitation', key: 'invitation' },
  { href: '#schedule', key: 'schedule' },
  { href: '#countdown', key: 'countdown' },
  { href: '#gallery', key: 'gallery' },
  { href: '#venue', key: 'venue' },
  { href: '#rsvp', key: 'rsvp' },
];

export default function Navbar({ t, lang, onLanguageChange, onOpenLinkBuilder }) {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setExpanded(false);

  return (
    <header className={`site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar navbar-expand-lg" aria-label="Primary navigation">
        <div className="container">
          <a className="navbar-brand" href="#top" onClick={closeMenu}>
            <span className="navbar-brand__initials">{weddingData.initials}</span>
            <span className="navbar-brand__date">{weddingData.weddingDate}</span>
          </a>

          <div className="navbar-actions d-flex align-items-center gap-2">
            {onOpenLinkBuilder && (
              <button
                type="button"
                className="lang-switch link-builder-toggle km-text"
                onClick={onOpenLinkBuilder}
                aria-label="បង្កើតតំណភ្ជាប់សម្រាប់ភ្ញៀវ"
                title="បង្កើតតំណភ្ជាប់សម្រាប់ភ្ញៀវ"
              >
                <i className="bi bi-link-45deg" aria-hidden="true" />
                <span>អញ្ជើញភ្ញៀវ</span>
              </button>
            )}

            <button
              type="button"
              className={`lang-switch ${lang === 'km' ? 'is-active' : ''}`}
              onClick={() => onLanguageChange(lang === 'en' ? 'km' : 'en')}
              aria-label={`Switch language to ${t.languageLabel}`}
              aria-pressed={lang === 'km'}
              title={t.languageLabel}
            >
              <i className="bi bi-translate" aria-hidden="true" />
              <span>{t.languageLabel}</span>
            </button>

            <button
              type="button"
              className={`navbar-toggler custom-toggler ${expanded ? 'is-open' : ''}`}
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls="mainNav"
              aria-label={t.nav.menu}
            >
              <span className="toggler-line" />
              <span className="toggler-line" />
              <span className="toggler-line" />
            </button>
          </div>

          <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="mainNav">
            <ul className={`navbar-nav ms-auto ${lang === 'km' ? 'km-text' : ''}`}>
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.key}>
                  <a className="nav-link" href={item.href} onClick={closeMenu}>
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
