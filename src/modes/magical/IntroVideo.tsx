import { useCallback, useEffect, useRef, useState } from 'react';
import { book, identity } from '../../data/content';
import { setVoiceActive } from '../../components/Audio/audioManager';
import { useAudio } from '../../components/Audio/useAudio';
import { Icon } from '../../components/Icon';

const VIDEO_SRC = '/media/intro/hello.mp4';
const POSTER_SRC = '/media/intro/hello-poster.webp';

type Phase = 'waiting' | 'playing' | 'paused' | 'ended';

interface IntroVideoProps {
  /** True once the book is open on this spread; the video starts then. */
  readonly active: boolean;
  readonly reducedMotion: boolean;
  /** Reports when the greeting starts, so the speech bubble can type along. */
  readonly onStart: () => void;
}

/**
 * Bhoomika's animated hello, framed like a painted plate on the left page (spec 7a).
 * - Plays once the book is open: with sound if sound is on, otherwise muted (the bubble is the caption).
 * - When it ends the portrait fades back in and gently breathes, so she never looks frozen.
 * - Reduced motion: no autoplay; the portrait shows with a play button.
 * - Missing video: the portrait stays; missing portrait too: a labelled placeholder.
 */
export function IntroVideo({ active, reducedMotion, onStart }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<Phase>('waiting');
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const { muted } = useAudio();
  const mutedRef = useRef(muted);

  // Sound follows the site's mute toggle at all times.
  useEffect(() => {
    mutedRef.current = muted;
    const video = videoRef.current;
    if (video) video.muted = muted;
  }, [muted]);

  // Lower the background ambience while she speaks.
  useEffect(() => {
    setVoiceActive(phase === 'playing' && !muted);
    return () => setVoiceActive(false);
  }, [phase, muted]);

  const play = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    video.muted = mutedRef.current;
    video.volume = 0.85;
    try {
      await video.play();
    } catch {
      // Browsers may refuse sound without a recent click: fall back to a silent play.
      try {
        video.muted = true;
        await video.play();
      } catch {
        setPhase('paused');
      }
    }
  }, []);

  useEffect(() => {
    if (!active || reducedMotion || videoFailed) return undefined;
    // Small pause so the page has settled after the cover swing.
    const timer = window.setTimeout(() => void play(), 350);
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion, videoFailed, play]);

  // Without a video, the greeting still types out once the page is showing.
  useEffect(() => {
    if (active && (videoFailed || reducedMotion)) onStart();
  }, [active, videoFailed, reducedMotion, onStart]);

  // Pause when the page is no longer shown (page turned, chapter opened).
  useEffect(() => {
    if (!active) videoRef.current?.pause();
  }, [active]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (phase === 'playing') video.pause();
    else void play();
  };

  const showVideo = !videoFailed && (phase === 'playing' || phase === 'paused');
  const buttonLabel = phase === 'playing' ? book.intro.pause : phase === 'ended' ? book.intro.replay : book.intro.play;
  const buttonIcon = phase === 'playing' ? 'pause' : phase === 'ended' ? 'replay' : 'play';

  return (
    <figure className={`intro-plate intro-plate--${phase}`}>
      <div className="intro-plate__frame">
        {posterFailed && videoFailed ? (
          <span className="intro-plate__placeholder">{book.introPlaceholder}</span>
        ) : (
          <img
            className="intro-plate__poster"
            src={POSTER_SRC}
            alt={videoFailed ? `Watercolor portrait of ${identity.shortName}` : ''}
            width={960}
            height={1200}
            decoding="async"
            onError={() => setPosterFailed(true)}
          />
        )}
        {!videoFailed && (
          <video
            ref={videoRef}
            className={`intro-plate__video ${showVideo ? 'is-visible' : ''}`}
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            preload="metadata"
            playsInline
            muted
            aria-label={book.intro.videoLabel}
            onPlay={() => {
              setPhase('playing');
              onStart();
            }}
            onPause={(e) => {
              if (!e.currentTarget.ended) setPhase('paused');
            }}
            onEnded={() => setPhase('ended')}
            onError={() => setVideoFailed(true)}
          />
        )}
      </div>
      {!videoFailed && (
        <button type="button" className="intro-plate__button" onClick={toggle} aria-label={buttonLabel}>
          <Icon name={buttonIcon} size={16} />
        </button>
      )}
    </figure>
  );
}
