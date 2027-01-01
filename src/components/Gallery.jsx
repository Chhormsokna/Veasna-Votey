import { useCallback, useEffect, useMemo, useState } from 'react';
import { Reveal, SectionHeading, SmartImage } from './Decorations';
import { weddingData } from '../data/weddingData';

export default function Gallery({ t, lang }) {
  const photos = useMemo(() => weddingData.gallery || [], []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const total = photos.length;
  const currentPhoto = photos[currentIndex] || null;
  const activePhoto = lightboxIndex === null ? null : photos[lightboxIndex];

  const showNext = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % total);
  }, [total]);

  const showPrev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % total));
  }, [total]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total));
  }, [total]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, closeLightbox, nextLightbox, prevLightbox]);

  if (!total || !currentPhoto) return null;

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.heading}
            subtitle={t.gallery.subheading}
            lang={lang}
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="gallery-slider" aria-roledescription="carousel" aria-label={t.gallery.heading}>
            <div className="gallery-frame">
              <button
                type="button"
                className="gallery-frame__nav gallery-frame__nav--prev"
                onClick={showPrev}
                aria-label={t.gallery.previous}
              >
                <i className="bi bi-chevron-left" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="gallery-frame__media"
                onClick={() => openLightbox(currentIndex)}
                aria-label={currentPhoto.caption?.[lang] || `${weddingData.groom} and ${weddingData.bride}`}
              >
                <SmartImage
                  key={currentPhoto.src}
                  src={currentPhoto.src}
                  alt={currentPhoto.caption?.[lang] || ''}
                  className="gallery-frame__image"
                />
              </button>

              <button
                type="button"
                className="gallery-frame__nav gallery-frame__nav--next"
                onClick={showNext}
                aria-label={t.gallery.next}
              >
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-frame__meta">
              <p className={`gallery-frame__caption ${lang === 'km' ? 'km-text' : ''}`}>
                {currentPhoto.caption?.[lang] || ''}
              </p>
              <p className="gallery-frame__counter">
                {currentIndex + 1} / {total}
              </p>
            </div>

            <div className="gallery-dots" aria-label="Slide navigation">
              {photos.map((photo, index) => (
                <button
                  key={`${photo.src}-${index}`}
                  type="button"
                  className={`gallery-dot ${index === currentIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to photo ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption?.[lang] || t.gallery.heading}
          onClick={closeLightbox}
        >
          <div className="lightbox__backdrop" aria-hidden="true" />
          <button type="button" className="lightbox__close" onClick={closeLightbox} aria-label={t.gallery.close}>
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prevLightbox();
            }}
            aria-label={t.gallery.previous}
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <SmartImage
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.caption?.[lang] || ''}
              className="lightbox__image"
            />
            {activePhoto.caption && (
              <figcaption className={`lightbox__caption ${lang === 'km' ? 'km-text' : ''}`}>
                {activePhoto.caption[lang]}
                <span className="lightbox__counter">
                  {lightboxIndex + 1} / {total}
                </span>
              </figcaption>
            )}
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              nextLightbox();
            }}
            aria-label={t.gallery.next}
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
