import { useEffect, useRef, useState } from 'react';
import { identity, ui } from '../../data/content';
import { hrefs } from '../../router/routes';
import { Icon } from '../../components/Icon';
import { ExternalLink } from './ExternalLink';
import { BronzePaperclip, DriedBabysBreath, WashiTape } from './StationeryAccents';

const FRAME_COUNT = 48;
const FRAME_WIDTH = 560;
const FRAME_HEIGHT = 545;

const frameSrc = (index: number) => `/media/transform/frame_${String(index).padStart(2, '0')}.webp`;

export function ScrollTransformVideo() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [showLeftNote, setShowLeftNote] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [showRightNote, setShowRightNote] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const runway = runwayRef.current;
    if (!canvas || !runway) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let lastDrawn = -1;
    let targetProgress = reducedMotion ? 1 : 0;
    let smoothProgress = reducedMotion ? 1 : 0;
    let rafId = 0;
    let disposed = false;

    const findNearestLoaded = (targetIndex: number): HTMLImageElement | null => {
      const exact = frames[targetIndex];
      if (exact) return exact;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const prev = targetIndex - offset >= 0 ? frames[targetIndex - offset] : null;
        if (prev) return prev;
        const next = targetIndex + offset < FRAME_COUNT ? frames[targetIndex + offset] : null;
        if (next) return next;
      }
      return null;
    };

    const drawFrame = (progress: number) => {
      const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(progress * (FRAME_COUNT - 1))));
      const img = findNearestLoaded(idx);
      if (!img) return;
      if (idx === lastDrawn && frames[idx]) return;
      ctx.clearRect(0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      ctx.drawImage(img, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      if (frames[idx]) lastDrawn = idx;

      // Subtle firelight aura blooms seamlessly behind her during the flame transformation (15%–62%).
      if (stageRef.current) {
        const firePhase = Math.max(0, 1 - Math.abs(progress - 0.36) / 0.28);
        const easedFire = firePhase * firePhase * (3 - 2 * firePhase);
        stageRef.current.style.setProperty('--fire-glow', easedFire.toFixed(3));
        stageRef.current.style.setProperty('--stage-p', progress.toFixed(4));
      }
    };

    const loadFrame = (index: number, highPriority = false) => {
      const img = new Image();
      img.decoding = 'async';
      if (highPriority) img.fetchPriority = 'high';
      img.src = frameSrc(index);
      img.onload = () => {
        if (disposed) return;
        frames[index] = img;
        const desiredIdx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(smoothProgress * (FRAME_COUNT - 1))));
        if (index === desiredIdx || lastDrawn === -1) {
          drawFrame(smoothProgress);
        }
      };
    };

    if (reducedMotion) {
      loadFrame(FRAME_COUNT - 1, true);
      return () => {
        disposed = true;
      };
    }

    // Load opening frame + final frame + a quick coarse pass first for instant responsiveness, then all remaining frames.
    loadFrame(0, true);
    loadFrame(FRAME_COUNT - 1);
    for (let i = 4; i < FRAME_COUNT - 1; i += 4) loadFrame(i);
    const deferTimer = window.setTimeout(() => {
      if (disposed) return;
      for (let i = 1; i < FRAME_COUNT - 1; i++) {
        if (i % 4 !== 0) loadFrame(i);
      }
    }, 120);

    const computeScrollProgress = () => {
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      return Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      if (disposed) return;
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) > 0.0008) {
        smoothProgress += diff * 0.22;
        drawFrame(smoothProgress);
        rafId = window.requestAnimationFrame(tick);
      } else {
        smoothProgress = targetProgress;
        drawFrame(smoothProgress);
        rafId = 0;
      }
    };

    const onScroll = () => {
      targetProgress = computeScrollProgress();
      setScrolled((prev) => {
        const next = targetProgress > 0.06;
        return prev === next ? prev : next;
      });
      setShowLeftNote((prev) => {
        const next = targetProgress >= 0.14;
        return prev === next ? prev : next;
      });
      setShowRightNote((prev) => {
        const next = targetProgress >= 0.48;
        return prev === next ? prev : next;
      });
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    // Subtle spatial 3D pointer parallax on the portrait stage frame (desktop fine pointers).
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let ptrTargetX = 0;
    let ptrTargetY = 0;
    let ptrX = 0;
    let ptrY = 0;
    let ptrRaf = 0;

    const tickPointer = () => {
      if (disposed || !stageRef.current) return;
      ptrX += (ptrTargetX - ptrX) * 0.1;
      ptrY += (ptrTargetY - ptrY) * 0.1;
      stageRef.current.style.setProperty('--ptr-x', ptrX.toFixed(4));
      stageRef.current.style.setProperty('--ptr-y', ptrY.toFixed(4));
      if (Math.abs(ptrTargetX - ptrX) > 0.002 || Math.abs(ptrTargetY - ptrY) > 0.002) {
        ptrRaf = window.requestAnimationFrame(tickPointer);
      } else {
        ptrRaf = 0;
      }
    };

    const onStagePointer = (e: PointerEvent) => {
      if (!finePointer) return;
      ptrTargetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      ptrTargetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!ptrRaf) ptrRaf = window.requestAnimationFrame(tickPointer);
    };

    const onStageLeave = () => {
      ptrTargetX = 0;
      ptrTargetY = 0;
      if (!ptrRaf) ptrRaf = window.requestAnimationFrame(tickPointer);
    };

    targetProgress = computeScrollProgress();
    smoothProgress = targetProgress;
    if (targetProgress >= 0.14) setShowLeftNote(true);
    if (targetProgress >= 0.48) setShowRightNote(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', onStagePointer, { passive: true });
      document.addEventListener('pointerleave', onStageLeave, { passive: true });
    }

    return () => {
      disposed = true;
      window.clearTimeout(deferTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ptrRaf) window.cancelAnimationFrame(ptrRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onStagePointer);
      document.removeEventListener('pointerleave', onStageLeave);
    };
  }, []);

  return (
    <div ref={runwayRef} className="pro-stage-runway">
      <div ref={stageRef} className="pro-stage">
        <div className="pro-stage__aura" aria-hidden="true" />

        {/* Upper-left scroll pop-up vintage scrapbook note (near face) */}
        <div className={`pro-stage__note pro-stage__note--left ${showLeftNote ? 'is-visible' : ''}`}>
          <span className="pro-stage__note-scrap" aria-hidden="true" />
          <div className="pro-stage__note-card">
            <p className="pro-stage__note-text">Hey! I&rsquo;m Bhoomika Dhirde</p>
          </div>
          <WashiTape className="pro-stage__note-tape" />
          <DriedBabysBreath className="pro-stage__note-sprig" />
        </div>

        {/* Lower-right scroll pop-up vintage scrapbook note (down near hands) */}
        <div className={`pro-stage__note pro-stage__note--right ${showRightNote ? 'is-visible' : ''}`}>
          <span className="pro-stage__note-scrap" aria-hidden="true" />
          <a className="pro-stage__note-card pro-stage__note-card--link" href={hrefs.proSection('contact')}>
            <span className="pro-stage__note-text">Let&rsquo;s work Together</span>
            <span className="pro-stage__note-flourish" aria-hidden="true">♡</span>
          </a>
          <BronzePaperclip className="pro-stage__note-clip" />
        </div>

        <div className="pro-stage__frame">
          <canvas
            ref={canvasRef}
            width={FRAME_WIDTH}
            height={FRAME_HEIGHT}
            className="pro-stage__canvas"
            role="img"
            aria-label={`${identity.fullName} portrait transitioning into professional attire as you scroll`}
          />
        </div>
        <div className="pro-stage__actions">
          <a className="pro-btn pro-btn--primary pro-btn--small" href={identity.resumePath} download={identity.resumeFileName}>
            <Icon name="download" size={16} />
            {ui.downloadResume}
          </a>
          <ExternalLink className="pro-btn pro-btn--small" href={identity.github}>
            <Icon name="github" size={16} />
            GitHub
          </ExternalLink>
          <ExternalLink className="pro-btn pro-btn--small" href={identity.linkedin}>
            <Icon name="linkedin" size={16} />
            LinkedIn
          </ExternalLink>
          <a className="pro-btn pro-btn--small" href={hrefs.proSection('contact')}>
            <Icon name="mail" size={16} />
            {ui.contactMe}
          </a>
        </div>
        <p className={`pro-stage__hint ${scrolled ? 'is-hidden' : ''}`} aria-hidden="true">
          <span className="pro-stage__hint-dot" />
          Scroll to reveal
        </p>
        <div className="pro-stage__meter" aria-hidden="true">
          <span className="pro-stage__meter-fill" />
        </div>
      </div>
    </div>
  );
}
