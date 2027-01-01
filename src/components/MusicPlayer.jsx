import { useCallback, useEffect, useRef, useState } from 'react';
import { musicSrc } from '../data/weddingData';

const bundledMusic = import.meta.glob('../assets/music/wedding-music.mp3', {
  query: '?url',
  import: 'default',
  eager: true,
});

const bundledDefault = Object.values(bundledMusic)[0];
const sourceUrl = musicSrc || bundledDefault || '';

export default function MusicPlayer({ t, visible, controlRef }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(sourceUrl));

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !available || !sourceUrl) return;
    audio.loop = true;
    audio.volume = 0.45;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [available]);

  // Expose an immediate play function so the envelope tap (a user gesture)
  // can start music without being blocked by browser autoplay policies.
  useEffect(() => {
    if (!controlRef) return undefined;
    controlRef.current = startPlayback;
    return () => {
      controlRef.current = null;
    };
  }, [controlRef, startPlayback]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      startPlayback();
    }
  };

  if (!sourceUrl) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src={sourceUrl}
        loop
        preload="none"
        onError={() => {
          setAvailable(false);
          setPlaying(false);
        }}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      {visible && available && (
        <button
          type="button"
          className={`music-player ${playing ? 'is-playing' : ''}`}
          onClick={toggle}
          aria-label={playing ? t.music.pause : t.music.play}
          aria-pressed={playing}
          title={playing ? t.music.pause : t.music.play}
        >
          <span className="music-player__ring" aria-hidden="true" />
          <i
            className={`bi ${playing ? 'bi-volume-up-fill' : 'bi-volume-mute-fill'}`}
            aria-hidden="true"
          />
          <span className="music-player__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      )}
    </>
  );
}
