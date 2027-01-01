import { useCallback, useEffect, useRef, useState } from 'react';
import EnvelopeOpening from './components/EnvelopeOpening';
import Navbar from './components/Navbar';
import WeddingCover from './components/WeddingCover';
import InvitationSection from './components/InvitationSection';
import Countdown from './components/Countdown';
import WeddingSchedule from './components/WeddingSchedule';
import Gallery from './components/Gallery';
import WeddingGift from './components/WeddingGift';
import RSVP from './components/RSVP';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import InviteLinkBuilder from './components/InviteLinkBuilder';
import { translations } from './data/translations';

const LANGUAGE_KEY = 'wedding_language';

function getGuestNameFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') || params.get('guest') || params.get('name') || '';
    return raw.trim().slice(0, 80);
  } catch {
    return '';
  }
}

function isLinkBuilderMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('links') === '1' || params.get('admin') === '1';
  } catch {
    return false;
  }
}

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    return saved === 'km' || saved === 'en' ? saved : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [lang, setLang] = useState(getInitialLanguage);
  const [guestName] = useState(getGuestNameFromUrl);
  const [linkBuilderOpen, setLinkBuilderOpen] = useState(isLinkBuilderMode);
  const [siteReady, setSiteReady] = useState(false);
  const [envelopeMounted, setEnvelopeMounted] = useState(true);
  const musicControlRef = useRef(null);

  const t = translations[lang] || translations.en;

  const changeLanguage = useCallback((nextLang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_KEY, nextLang);
    } catch {
      // Storage may be disabled; language still switches for this visit.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'km' ? 'km' : 'en';
  }, [lang]);

  // Keep the page still while the envelope is being opened.
  useEffect(() => {
    document.body.classList.toggle('invitation-locked', !siteReady);
    return () => document.body.classList.remove('invitation-locked');
  }, [siteReady]);

  const handleOpenStart = useCallback(() => {
    musicControlRef.current?.();
  }, []);

  const handleOpenComplete = useCallback(() => setSiteReady(true), []);
  const handleOpenFinished = useCallback(() => setEnvelopeMounted(false), []);

  const closeLinkBuilder = useCallback(() => {
    setLinkBuilderOpen(false);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('links') || url.searchParams.has('admin')) {
        url.searchParams.delete('links');
        url.searchParams.delete('admin');
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Ignore history errors
    }
  }, []);

  return (
    <>
      {envelopeMounted && !linkBuilderOpen && (
        <EnvelopeOpening
          t={t}
          lang={lang}
          guestName={guestName}
          onStart={handleOpenStart}
          onComplete={handleOpenComplete}
          onFinished={handleOpenFinished}
        />
      )}

      {(siteReady || linkBuilderOpen) && (
        <div className="wedding-site">
          <Navbar
            t={t}
            lang={lang}
            onLanguageChange={changeLanguage}
            onOpenLinkBuilder={!guestName ? () => setLinkBuilderOpen(true) : null}
          />
          <main>
            <WeddingCover t={t} lang={lang} />
            <InvitationSection t={t} lang={lang} guestName={guestName} />
            <WeddingSchedule t={t} lang={lang} />
            <Countdown t={t} lang={lang} />
            <Gallery t={t} lang={lang} />
            <WeddingGift lang={lang} />
            <RSVP t={t} lang={lang} guestName={guestName} />
          </main>
          <Footer t={t} lang={lang} />
        </div>
      )}

      {linkBuilderOpen && <InviteLinkBuilder onClose={closeLinkBuilder} />}

      <MusicPlayer t={t} visible={siteReady} controlRef={musicControlRef} />
    </>
  );
}
