import type { TrailExtra, TrailStyle } from './outfits';

/**
 * Canvas sparkle trail. Particle counts are capped (lower in Lite mode), drawing uses
 * pre-rendered glow sprites with additive blending, and nothing runs while the tab is hidden
 * because the owner's requestAnimationFrame loop stops.
 */

type Kind = 'dot' | 'star' | 'firefly';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  sprite: HTMLCanvasElement;
  kind: Kind;
  phase: number;
}

const SPRITE_SIZE = 32;

function makeGlowSprite(rgb: readonly [number, number, number]): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = SPRITE_SIZE;
  canvas.height = SPRITE_SIZE;
  const g = canvas.getContext('2d');
  if (!g) return canvas;
  const c = SPRITE_SIZE / 2;
  const grad = g.createRadialGradient(c, c, 0, c, c, c);
  const [r, gr, b] = rgb;
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.18, `rgba(${r},${gr},${b},0.95)`);
  grad.addColorStop(0.5, `rgba(${r},${gr},${b},0.28)`);
  grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return canvas;
}

function makeStarSprite(rgb: readonly [number, number, number]): HTMLCanvasElement {
  const canvas = makeGlowSprite(rgb);
  const g = canvas.getContext('2d');
  if (!g) return canvas;
  const c = SPRITE_SIZE / 2;
  const [r, gr, b] = rgb;
  g.strokeStyle = `rgba(${r},${gr},${b},0.9)`;
  g.lineWidth = 1.2;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(c, 2);
  g.lineTo(c, SPRITE_SIZE - 2);
  g.moveTo(2, c);
  g.lineTo(SPRITE_SIZE - 2, c);
  g.stroke();
  return canvas;
}

const FIREFLY: readonly [number, number, number] = [214, 255, 120];

export class Trail {
  private readonly g: CanvasRenderingContext2D | null;
  private particles: Particle[] = [];
  private glow: HTMLCanvasElement[] = [];
  private stars: HTMLCanvasElement[] = [];
  private firefly: HTMLCanvasElement;
  private extra: TrailExtra = null;
  private dpr = 1;
  private width = 0;
  private height = 0;
  private carry = 0;
  max = 140;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.g = canvas.getContext('2d');
    this.firefly = makeGlowSprite(FIREFLY);
    this.resize();
  }

  setStyle(style: TrailStyle): void {
    this.glow = style.colors.map(makeGlowSprite);
    this.stars = style.colors.map(makeStarSprite);
    this.extra = style.extra;
  }

  resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  get active(): boolean {
    return this.particles.length > 0;
  }

  private pickSprite(star: boolean): HTMLCanvasElement {
    const list = star ? this.stars : this.glow;
    return list[Math.floor(Math.random() * list.length)] ?? this.firefly;
  }

  private add(p: Omit<Particle, 'age' | 'phase'>): void {
    if (this.particles.length >= this.max) this.particles.shift();
    this.particles.push({ ...p, age: 0, phase: Math.random() * Math.PI * 2 });
  }

  /** Emits along the fairy's path. `rate` is particles per second; `vx/vy` is her velocity. */
  emit(x: number, y: number, vx: number, vy: number, rate: number, dt: number): void {
    this.carry += rate * dt;
    while (this.carry >= 1) {
      this.carry -= 1;
      const jitter = 6;
      this.add({
        x: x + (Math.random() - 0.5) * jitter,
        y: y + 6 + (Math.random() - 0.5) * jitter,
        vx: -vx * 0.06 + (Math.random() - 0.5) * 22,
        vy: -vy * 0.06 + Math.random() * 18 + 4,
        life: 0.6 + Math.random() * 0.9,
        size: 5 + Math.random() * 9,
        sprite: this.pickSprite(Math.random() < 0.22),
        kind: Math.random() < 0.22 ? 'star' : 'dot',
      });
      // Chapter companions ride along now and then.
      if (this.extra === 'fireflies' && Math.random() < 0.08) {
        this.add({
          x: x + (Math.random() - 0.5) * 40,
          y: y + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 30,
          vy: (Math.random() - 0.5) * 30,
          life: 2.2 + Math.random() * 1.8,
          size: 10 + Math.random() * 6,
          sprite: this.firefly,
          kind: 'firefly',
        });
      }
      if (this.extra === 'starlight' && Math.random() < 0.12) {
        this.add({
          x: x + (Math.random() - 0.5) * 30,
          y: y + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          life: 1.6 + Math.random() * 1.4,
          size: 12 + Math.random() * 8,
          sprite: this.pickSprite(true),
          kind: 'star',
        });
      }
    }
  }

  /** Easter egg: a radial burst of sparkles. */
  burst(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 180;
      this.add({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        life: 0.9 + Math.random() * 0.9,
        size: 6 + Math.random() * 12,
        sprite: this.pickSprite(Math.random() < 0.35),
        kind: Math.random() < 0.35 ? 'star' : 'dot',
      });
    }
  }

  clear(): void {
    this.particles = [];
    this.carry = 0;
    this.g?.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  step(dt: number, time: number): void {
    const g = this.g;
    if (!g) return;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.clearRect(0, 0, this.width, this.height);
    if (this.particles.length === 0) return;
    // Normal blending: additive "lighter" would wash gold sparkles out to white over the parchment.
    const survivors: Particle[] = [];
    for (const p of this.particles) {
      p.age += dt;
      if (p.age >= p.life) continue;
      survivors.push(p);
      const k = p.age / p.life;
      if (p.kind === 'firefly') {
        // Fireflies wander and glow slowly on and off.
        p.vx += (Math.random() - 0.5) * 60 * dt;
        p.vy += (Math.random() - 0.5) * 60 * dt;
        p.vx *= 0.98;
        p.vy *= 0.98;
      } else {
        p.vx *= 1 - 1.6 * dt;
        p.vy = p.vy * (1 - 1.6 * dt) + 14 * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const fade = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
      const twinkle = p.kind === 'dot' ? 1 : 0.55 + 0.45 * Math.sin(time * (p.kind === 'firefly' ? 3 : 9) + p.phase);
      g.globalAlpha = Math.max(fade * twinkle, 0);
      const size = p.size * (p.kind === 'dot' ? 1 - k * 0.5 : 1);
      g.drawImage(p.sprite, p.x - size / 2, p.y - size / 2, size, size);
    }
    this.particles = survivors;
    g.globalAlpha = 1;
  }
}
