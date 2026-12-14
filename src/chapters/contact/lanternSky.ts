/**
 * The Lantern Night sky, drawn on a canvas: stars, and a crowd of paper lanterns rising at different
 * depths from the river bank (tiny and many far away, large and soft in front), mirrored in the river.
 * The nearer lanterns (about 40) can be tapped to send them higher. Calm mode draws one still frame.
 */

interface Lantern {
  x: number;
  y: number;
  /** Depth: 0 far away, 1 right in front. */
  z: number;
  speed: number;
  sway: number;
  flicker: number;
  /** Extra brightness and lift after a tap; fades back to 0. */
  boost: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
}

const FAR = 110;
const NEAR = 40;
const STARS = 160;
/** The river takes the bottom of the canvas; lanterns are released from its bank. */
export const RIVER_TOP = 0.8;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** One lantern drawn once, glow included, then stamped at any size. */
function makeSprite(): HTMLCanvasElement {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (!g) return c;
  const glow = g.createRadialGradient(64, 70, 4, 64, 70, 62);
  glow.addColorStop(0, 'rgba(255, 208, 138, 0.55)');
  glow.addColorStop(0.45, 'rgba(245, 163, 59, 0.18)');
  glow.addColorStop(1, 'rgba(245, 163, 59, 0)');
  g.fillStyle = glow;
  g.fillRect(0, 0, size, size);
  // The paper body: wide, softly domed top, narrower open bottom.
  const body = g.createLinearGradient(0, 38, 0, 96);
  body.addColorStop(0, '#c8641e');
  body.addColorStop(0.55, '#f5a33b');
  body.addColorStop(1, '#ffe3a8');
  g.fillStyle = body;
  g.beginPath();
  g.moveTo(46, 40);
  g.quadraticCurveTo(64, 32, 82, 40);
  g.lineTo(78, 94);
  g.quadraticCurveTo(64, 98, 50, 94);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255, 245, 210, 0.9)';
  g.beginPath();
  g.ellipse(64, 93, 10, 3, 0, 0, Math.PI * 2);
  g.fill();
  return c;
}

export class LanternSky {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly sprite: HTMLCanvasElement;
  private lanterns: Lantern[] = [];
  private stars: Star[] = [];
  private w = 0;
  private h = 0;
  private dpr = 1;
  private raf = 0;
  private last = 0;
  private running = false;
  private readonly calm: boolean;

  constructor(canvas: HTMLCanvasElement, calm: boolean) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sprite = makeSprite();
    this.calm = calm;
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, rect.width);
    this.h = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    if (this.lanterns.length === 0) this.populate();
    if (!this.running) this.draw(0);
  }

  private bank(): number {
    return this.h * RIVER_TOP;
  }

  private spawn(lantern: Lantern | null, z: number, anywhere: boolean): Lantern {
    const size = this.sizeOf(z);
    const l = lantern ?? { x: 0, y: 0, z, speed: 0, sway: 0, flicker: 0, boost: 0 };
    l.z = z;
    l.x = rand(0.02, 0.98);
    l.y = anywhere ? rand(-size, this.bank() - size) : this.bank() - size * 0.2;
    l.speed = rand(10, 18);
    l.sway = rand(0, Math.PI * 2);
    l.flicker = rand(0, Math.PI * 2);
    l.boost = 0;
    return l;
  }

  private populate(): void {
    const narrow = this.w < 720;
    const far = narrow ? 70 : FAR;
    const near = narrow ? 26 : NEAR;
    this.lanterns = [];
    for (let i = 0; i < far; i += 1) this.lanterns.push(this.spawn(null, rand(0.02, 0.5), true));
    for (let i = 0; i < near; i += 1) this.lanterns.push(this.spawn(null, rand(0.55, 1), true));
    // Draw far ones first so near ones sit in front.
    this.lanterns.sort((a, b) => a.z - b.z);
    this.stars = Array.from({ length: STARS }, () => ({
      x: Math.random(),
      y: Math.random() * RIVER_TOP * 0.95,
      r: rand(0.4, 1.4),
      phase: rand(0, Math.PI * 2),
    }));
  }

  private sizeOf(z: number): number {
    const scale = this.w < 720 ? 0.75 : 1;
    return (5 + z * z * 46) * scale;
  }

  start(): void {
    if (this.running || this.calm) return;
    this.running = true;
    this.last = performance.now();
    const tick = (now: number) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      this.step(dt);
      this.draw(now / 1000);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private step(dt: number): void {
    for (const l of this.lanterns) {
      const size = this.sizeOf(l.z);
      l.y -= (l.speed * (0.35 + l.z) + l.boost * 70) * dt;
      l.boost = Math.max(0, l.boost - dt * 0.35);
      if (l.y < -size * 1.5) this.spawn(l, l.z, false);
    }
  }

  private draw(t: number): void {
    const g = this.ctx;
    if (!g) return;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.w, this.h);

    for (const s of this.stars) {
      const tw = this.calm ? 0.8 : 0.55 + 0.45 * Math.sin(t * 1.3 + s.phase);
      g.globalAlpha = tw;
      g.fillStyle = '#f3e9c6';
      g.beginPath();
      g.arc(s.x * this.w, s.y * this.h, s.r, 0, Math.PI * 2);
      g.fill();
    }

    const bank = this.bank();
    for (const l of this.lanterns) {
      const size = this.sizeOf(l.z);
      const sway = this.calm ? 0 : Math.sin(t * 0.6 + l.sway) * (4 + l.z * 10);
      const x = l.x * this.w + sway;
      const flick = this.calm ? 1 : 0.86 + 0.14 * Math.sin(t * 7 + l.flicker) * Math.sin(t * 3.1 + l.flicker * 2);
      const alpha = Math.min(1, (0.35 + l.z * 0.65) * flick + l.boost * 0.4);
      // Fade lanterns in as they leave the bank, and out near the top of the sky.
      const rise = Math.min(1, Math.max(0, (bank - l.y) / (size * 3)));
      const top = Math.min(1, Math.max(0, (l.y + size) / (this.h * 0.12)));
      const d = size * (2.6 + l.boost * 0.8);
      g.globalAlpha = alpha * rise * top;
      g.drawImage(this.sprite, x - d / 2, l.y - d / 2, d, d);

      // Reflection in the river: mirrored about the bank, faint and wobbling.
      const ry = bank + (bank - l.y) * 0.55;
      if (ry < this.h + d && l.y > this.h * 0.25) {
        const wob = this.calm ? 0 : Math.sin(t * 2 + l.sway * 3) * 3;
        g.globalAlpha = alpha * rise * 0.22 * (1 - (ry - bank) / (this.h - bank + 1));
        g.drawImage(this.sprite, x - d / 2 + wob, ry - d / 4, d, d * 0.5);
      }
    }
    g.globalAlpha = 1;
  }

  /** Taps send a near lantern higher. Returns true if one was hit. */
  tap(clientX: number, clientY: number): boolean {
    const hit = this.hitTest(clientX, clientY);
    if (!hit) return false;
    hit.boost = 1;
    if (this.calm) this.draw(0);
    return true;
  }

  isOverLantern(clientX: number, clientY: number): boolean {
    return this.hitTest(clientX, clientY) !== null;
  }

  private hitTest(clientX: number, clientY: number): Lantern | null {
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const t = performance.now() / 1000;
    for (let i = this.lanterns.length - 1; i >= 0; i -= 1) {
      const l = this.lanterns[i];
      if (!l || l.z < 0.55) continue;
      const size = this.sizeOf(l.z);
      const sway = this.calm ? 0 : Math.sin(t * 0.6 + l.sway) * (4 + l.z * 10);
      const x = l.x * this.w + sway;
      if (Math.abs(px - x) < size * 0.6 && Math.abs(py - l.y) < size * 0.75) return l;
    }
    return null;
  }
}
