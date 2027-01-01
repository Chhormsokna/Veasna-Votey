import { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';

/** Delicate gold botanical corner flourish rendered as scalable inline SVG. */
export function FloralCorner({ position = 'tl', className = '' }) {
  return (
    <svg
      className={`floral-corner floral-corner--${position} ${className}`}
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 136 C6 78 26 34 88 12 C62 24 44 42 34 68 C52 52 76 42 104 40 C74 48 50 66 36 92 C56 78 78 70 100 70"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M4 136 C24 118 40 112 62 114"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M24 86 C14 80 10 70 12 60 C22 64 28 74 24 86Z"
        fill="currentColor"
        opacity="0.28"
      />
      <path
        d="M46 44 C40 34 40 24 46 16 C54 24 54 36 46 44Z"
        fill="currentColor"
        opacity="0.28"
      />
      <path
        d="M66 60 C64 48 68 38 78 32 C80 44 76 54 66 60Z"
        fill="currentColor"
        opacity="0.24"
      />
      <circle cx="96" cy="34" r="3" fill="currentColor" opacity="0.7" />
      <circle cx="110" cy="26" r="1.8" fill="currentColor" opacity="0.55" />
      <circle cx="34" cy="106" r="2" fill="currentColor" opacity="0.6" />
      <g transform="translate(26 26)" opacity="0.9">
        <circle cx="0" cy="0" r="5" stroke="currentColor" strokeWidth="1" />
        <circle cx="-7" cy="0" r="4" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="7" cy="0" r="4" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="0" cy="-7" r="4" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="0" cy="7" r="4" stroke="currentColor" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

/** Thin gold rule with a small centre diamond and heart accent. */
export function GoldDivider({ variant = 'default' }) {
  return (
    <div className={`gold-divider gold-divider--${variant}`} aria-hidden="true">
      <span className="gold-divider__line" />
      <span className="gold-divider__gem">
        <i className="bi bi-heart-fill" />
      </span>
      <span className="gold-divider__line" />
    </div>
  );
}

/** Shared section heading with eyebrow, serif title and optional subtitle. */
export function SectionHeading({ eyebrow, title, subtitle, lang = 'en', light = false }) {
  return (
    <div className={`section-heading text-center ${light ? 'section-heading--light' : ''}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${lang === 'km' ? 'km-text' : ''}`}>{title}</h2>
      <GoldDivider />
      {subtitle && <p className={`section-subtitle ${lang === 'km' ? 'km-text' : ''}`}>{subtitle}</p>}
    </div>
  );
}

/**
 * Scroll-triggered reveal powered by IntersectionObserver.
 * The animation itself is CSS-driven and disabled for reduced-motion users.
 */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/** Image component with an automatic local floral fallback if a photo is missing. */
export function SmartImage({ src, alt = '', fallback = weddingData.fallbackImage, ...props }) {
  const [currentSrc, setCurrentSrc] = useState(src || fallback);

  useEffect(() => {
    setCurrentSrc(src || fallback);
  }, [src, fallback]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallback) setCurrentSrc(fallback);
      }}
      {...props}
    />
  );
}

/** Intertwined editorial serif monogram (e.g. D & S) matching luxury print style. */
export function EditorialMonogram({
  first = weddingData.groom?.[0] || 'D',
  second = weddingData.bride?.[0] || 'S',
  className = '',
}) {
  return (
    <div className={`editorial-monogram ${className}`} aria-hidden="true">
      <span className="editorial-monogram__first">{first}</span>
      <span className="editorial-monogram__second">{second}</span>
    </div>
  );
}

/** Minimalist fine-line interlocking wedding rings illustration. */
export function WeddingRingsIcon({ className = '' }) {
  return (
    <svg
      className={`wedding-rings-icon ${className}`}
      viewBox="0 0 120 68"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Left ring with small diamond */}
      <circle cx="44" cy="40" r="18" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="44" cy="40" r="14.5" stroke="currentColor" strokeWidth="0.65" opacity="0.55" />
      {/* Diamond setting on top of left ring */}
      <polygon
        points="44,11 51,18 44,23 37,18"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="none"
      />
      <line x1="37" y1="18" x2="51" y2="18" stroke="currentColor" strokeWidth="0.75" opacity="0.75" />
      <line x1="44" y1="11" x2="44" y2="23" stroke="currentColor" strokeWidth="0.75" opacity="0.6" />
      {/* Right interlocking ring */}
      <circle cx="74" cy="40" r="18" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="74" cy="40" r="14.5" stroke="currentColor" strokeWidth="0.65" opacity="0.55" />
    </svg>
  );
}
