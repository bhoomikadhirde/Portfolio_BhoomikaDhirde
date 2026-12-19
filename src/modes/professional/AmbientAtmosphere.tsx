import { useEffect, useRef } from 'react';

interface AmbientAtmosphereProps {
  /** Ref to the root .pro container so scroll/cursor CSS variables stay scoped cleanly. */
  readonly containerRef: React.RefObject<HTMLDivElement | null>;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  speed: number;
  depth: number; // 0.35 (far) to 1.0 (near) for spatial parallax
  warm: boolean; // subtle amber vs champagne gold
}

/**
 * Lightweight ambient spatial layer for Professional mode:
 *  - Floating gold-leaf dust / warm candlelit embers drifting across depth planes
 *  - Smooth pointer-tracking spotlight CSS vars (--cursor-x, --cursor-y)
 *  - Scroll progress & subtle parallax CSS vars (--scroll-p, --bg-shift)
 *
 * Zero React re-renders per frame; strictly disabled for prefers-reduced-motion.
 */
export function AmbientAtmosphere({ containerRef }: AmbientAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const updateStaticScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      root.style.setProperty('--scroll-p', p.toFixed(4));
      root.style.setProperty('--bg-shift', `${(p * -42).toFixed(2)}px`);
      root.dataset.scrolled = window.scrollY > 48 ? 'true' : 'false';
    };

    if (reducedMotion) {
      root.style.setProperty('--cursor-x', '50%');
      root.style.setProperty('--cursor-y', '40%');
      updateStaticScroll();
      window.addEventListener('scroll', updateStaticScroll, { passive: true });
      return () => window.removeEventListener('scroll', updateStaticScroll);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Scale particle count gently for screen width (keeps mobile super snappy)
    const count = width < 640 ? 18 : width < 1100 ? 28 : 38;
    const motes: Mote[] = Array.from({ length: count }, (_, i) => {
      const depth = 0.35 + ((i * 7) % 13) / 19;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: (0.8 + Math.random() * 2.1) * (0.6 + depth * 0.55),
        vx: (Math.random() - 0.5) * 0.22 * depth,
        vy: -(0.12 + Math.random() * 0.28) * depth,
        alpha: 0.16 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.1,
        depth,
        warm: i % 3 === 0,
      };
    });

    // Smoothed cursor & scroll state (lerped inside rAF for silky inertia)
    let targetCx = width * 0.5;
    let targetCy = height * 0.36;
    let curCx = targetCx;
    let curCy = targetCy;
    let targetScroll = window.scrollY;
    let smoothScroll = targetScroll;
    let lastScrollY = targetScroll;
    let scrollVelocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      targetCx = e.clientX;
      targetCy = e.clientY;
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
      root.dataset.scrolled = targetScroll > 48 ? 'true' : 'false';
    };

    let rafId = 0;
    let lastTime = performance.now();
    let disposed = false;

    const frame = (now: number) => {
      if (disposed) return;
      const dt = Math.min(48, Math.max(8, now - lastTime));
      lastTime = now;
      const t = now * 0.001;

      // Smooth pointer candlelight & scroll parallax
      curCx += (targetCx - curCx) * 0.08;
      curCy += (targetCy - curCy) * 0.08;
      smoothScroll += (targetScroll - smoothScroll) * 0.12;
      const instantVel = targetScroll - lastScrollY;
      lastScrollY = targetScroll;
      scrollVelocity = scrollVelocity * 0.86 + instantVel * 0.14;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollP = Math.max(0, Math.min(1, smoothScroll / maxScroll));

      root.style.setProperty('--scroll-p', scrollP.toFixed(4));
      root.style.setProperty('--bg-shift', `${(scrollP * -48).toFixed(2)}px`);
      if (finePointer) {
        root.style.setProperty('--cursor-x', `${((curCx / Math.max(1, width)) * 100).toFixed(2)}%`);
        root.style.setProperty('--cursor-y', `${((curCy / Math.max(1, height)) * 100).toFixed(2)}%`);
      }

      // Draw floating gold dust / candlelit embers
      ctx.clearRect(0, 0, width, height);
      const ptrOffX = finePointer ? (curCx / Math.max(1, width) - 0.5) * 28 : 0;
      const ptrOffY = finePointer ? (curCy / Math.max(1, height) - 0.5) * 20 : 0;
      const stepScale = dt / 16.67;

      for (const m of motes) {
        m.x += m.vx * stepScale + Math.sin(t * 0.45 + m.phase) * 0.08 * m.depth;
        m.y += (m.vy - scrollVelocity * 0.025 * m.depth) * stepScale;

        // Wrap gracefully around viewport edges
        if (m.y < -12) {
          m.y = height + 10;
          m.x = Math.random() * width;
        } else if (m.y > height + 12) {
          m.y = -10;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 10;
        else if (m.x > width + 12) m.x = -10;

        const twinkle = 0.6 + 0.4 * Math.sin(t * m.speed + m.phase);
        const a = m.alpha * twinkle;
        const drawX = m.x - ptrOffX * m.depth;
        const drawY = m.y - ptrOffY * m.depth;
        const glowR = m.r * 3.8;

        const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowR);
        if (m.warm) {
          grad.addColorStop(0, `rgba(255, 206, 130, ${(a * 0.95).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(224, 148, 72, ${(a * 0.36).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(224, 148, 72, 0)');
        } else {
          grad.addColorStop(0, `rgba(248, 224, 168, ${(a * 0.9).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(230, 195, 122, ${(a * 0.32).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(230, 195, 122, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(drawX, drawY, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(frame);
    };

    onScroll();
    rafId = window.requestAnimationFrame(frame);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    if (finePointer) window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [containerRef]);

  return (
    <div className="pro-atmosphere" aria-hidden="true">
      <div className="pro-atmosphere__spotlight" />
      <canvas ref={canvasRef} className="pro-atmosphere__canvas" />
    </div>
  );
}
