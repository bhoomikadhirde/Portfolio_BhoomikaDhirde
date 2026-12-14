/**
 * Shapes for the Chapter 2 scenery, generated in code (no traced or copied art).
 * Distant pines and trees are silhouettes used as CSS masks, so their colour can follow the time of day.
 */
import type { CSSProperties } from 'react';
import { CREEK, WORLD_WIDTHS } from '../path';

/** Small deterministic random numbers, so the forest looks the same on every visit. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const f = (n: number) => n.toFixed(1);
const circle = (cx: number, cy: number, r: number) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(r * 2)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-r * 2)} 0Z`;

function pine(x: number, base: number, h: number, w: number): string {
  let d = `M${f(x - w * 0.06)} ${f(base)}h${f(w * 0.12)}v${f(-h * 0.2)}h${f(-w * 0.12)}Z`;
  const tiers = 4;
  for (let k = 0; k < tiers; k += 1) {
    const bottom = base - h * 0.12 - (k * h * 0.78) / tiers;
    const width = w * (1 - k * 0.2);
    const top = bottom - h * 0.36;
    d += `M${f(x - width / 2)} ${f(bottom)}Q${f(x - width * 0.12)} ${f(bottom - h * 0.12)} ${f(x)} ${f(top)}Q${f(x + width * 0.12)} ${f(bottom - h * 0.12)} ${f(x + width / 2)} ${f(bottom)}Z`;
  }
  return d;
}

function asMask(width: number, height: number, d: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><path d="${d}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** A row of pines that tiles seamlessly (trees crossing an edge are drawn on both sides). */
function pineRow(seed: number, count: number, minH: number, maxH: number): string {
  const W = 1200;
  const H = 300;
  const r = seeded(seed);
  let d = `M0 ${H - 12}H${W}V${H}H0Z`;
  for (let i = 0; i < count; i += 1) {
    const x = ((i + 0.5) * W) / count + (r() - 0.5) * 40;
    const h = minH + r() * (maxH - minH);
    const w = h * (0.36 + r() * 0.12);
    for (const shift of [-W, 0, W]) {
      const cx = x + shift;
      if (cx + w / 2 > 0 && cx - w / 2 < W) d += pine(cx, H - 8, h, w);
    }
  }
  return asMask(W, H, d);
}

/** Rounded broadleaf trees mixed with a few pines, for the middle distance. */
function treeRow(seed: number): string {
  const W = 1400;
  const H = 420;
  const r = seeded(seed);
  let d = `M0 ${H - 16}H${W}V${H}H0Z`;
  const count = 9;
  for (let i = 0; i < count; i += 1) {
    const x = ((i + 0.5) * W) / count + (r() - 0.5) * 50;
    const isPine = r() < 0.3;
    for (const shift of [-W, 0, W]) {
      const cx = x + shift;
      if (cx < -200 || cx > W + 200) continue;
      if (isPine) {
        const h = 230 + r() * 120;
        d += pine(cx, H - 10, h, h * 0.4);
        continue;
      }
      const top = H - 170 - r() * 110;
      d += `M${f(cx - 9)} ${H}V${f(top + 40)}h18V${H}Z`;
      const size = 62 + r() * 30;
      d += circle(cx, top, size);
      d += circle(cx - size * 0.75, top + size * 0.45, size * 0.7);
      d += circle(cx + size * 0.78, top + size * 0.4, size * 0.72);
      d += circle(cx + size * 0.1, top - size * 0.55, size * 0.62);
    }
  }
  return asMask(W, H, d);
}

/** Grass blades along the very front. */
function grassRow(): string {
  const W = 600;
  const H = 90;
  const r = seeded(31);
  let d = `M0 ${H - 26}H${W}V${H}H0Z`;
  for (let x = 0; x < W; x += 7 + r() * 6) {
    const h = 30 + r() * 52;
    const lean = (r() - 0.5) * 22;
    d += `M${f(x - 3.5)} ${H - 20}Q${f(x + lean * 0.4)} ${f(H - 20 - h * 0.6)} ${f(x + lean)} ${f(H - 20 - h)}Q${f(x + lean * 0.3 + 2)} ${f(H - 20 - h * 0.5)} ${f(x + 4)} ${H - 20}Z`;
  }
  return asMask(W, H, d);
}

export const MASKS = {
  haze: pineRow(3, 22, 90, 170),
  far: pineRow(11, 15, 140, 270),
  mid: treeRow(5),
  grass: grassRow(),
} as const;

export function maskStyle(mask: string): CSSProperties {
  return { maskImage: mask, WebkitMaskImage: mask };
}

/* ---------- the ground and the winding path (world layer) ---------- */

/** Ground art spans from half a screen before the trailhead to beyond the oak (in screen widths). */
export const GROUND_START = -0.5;
export const GROUND_WIDTHS = WORLD_WIDTHS + 2;
export const GW = GROUND_WIDTHS * 1000;
export const GH = 400;

/** Screen-width position along the world -> x in the ground drawing. */
const gx = (worldX: number) => (worldX - GROUND_START) * 1000;

const hillTop = (x: number) => 46 + Math.sin(x / 310) * 16 + Math.sin(x / 120 + 1.3) * 7;
const pathMid = (x: number) => 172 + Math.sin(x / 430) * 12 + Math.sin(x / 160 + 0.6) * 5;

function groundPaths() {
  let hill = `M0 ${GH}`;
  let edge = '';
  for (let x = 0; x <= GW; x += 40) hill += `L${x} ${f(hillTop(x))}`;
  hill += `L${GW} ${GH}Z`;

  // The path: a ribbon wider at the front edge, so it reads as a trail seen from the side.
  let top = '';
  let bottom = '';
  for (let x = 0; x <= GW; x += 40) {
    const m = pathMid(x);
    top += `${x === 0 ? 'M' : 'L'}${x} ${f(m - 20)}`;
    bottom = `L${x} ${f(m + 26)}${bottom}`;
  }
  const path = `${top}${bottom}Z`;
  for (let x = 0; x <= GW; x += 40) edge += `${x === 0 ? 'M' : 'L'}${x} ${f(pathMid(x) + 26)}`;

  // The creek crosses the path near the fawn's meadow.
  const cx = gx(CREEK * WORLD_WIDTHS + 0.55);
  const creek = `M${f(cx - 26)} ${f(hillTop(cx - 26))}C${f(cx - 50)} 140 ${f(cx + 40)} 210 ${f(cx + 10)} ${GH}H${f(cx + 120)}C${f(cx + 120)} 230 ${f(cx + 10)} 150 ${f(cx + 20)} ${f(hillTop(cx + 20))}Z`;

  // Flower speckles across the meadow (blossom, lavender, cream).
  const r = seeded(17);
  const dots: { x: number; y: number; c: number }[] = [];
  for (let i = 0; i < 520; i += 1) {
    const x = r() * GW;
    const y = hillTop(x) + 12 + r() * (GH - hillTop(x) - 16);
    const m = pathMid(x);
    if (y > m - 26 && y < m + 32) continue;
    if (Math.abs(x - cx - 30) < 90) continue;
    dots.push({ x, y, c: Math.floor(r() * 3) });
  }
  return { hill, path, edge, creek, dots };
}

export const GROUND = groundPaths();
export const DOT_COLORS = ['#e7a0a8', '#9c8ac7', '#f6efd9'] as const;

export type ClumpKind = 'blossom' | 'lavender' | 'daisy' | 'fern';

/** Where the foreground clumps sit, in screen widths along the front layer. */
export function clumpPositions(narrow: boolean, length: number): readonly { readonly x: number; readonly kind: ClumpKind; readonly size: number }[] {
  const r = seeded(narrow ? 41 : 43);
  const kinds: readonly ClumpKind[] = ['blossom', 'lavender', 'daisy', 'fern'];
  const step = narrow ? 0.55 : 0.32;
  const out: { x: number; kind: ClumpKind; size: number }[] = [];
  for (let x = -0.1; x < length; x += step * (0.7 + r() * 0.6)) {
    out.push({ x, kind: kinds[Math.floor(r() * kinds.length)] ?? 'fern', size: 0.75 + r() * 0.5 });
  }
  return out;
}
