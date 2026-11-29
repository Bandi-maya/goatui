"use client";

import React, { useEffect, useRef } from "react";

/* GOAT UI liquid glass runtime (own code, TypeScript port of the glass4 engine).
   Rim-slope liquid glass for canvas 2D: a signed-distance shape gets real
   refraction of the backdrop (strong bend at the rim, clear center), chromatic
   RGB split, frost, tint, meniscus, fresnel, dual speculars, directional rim
   light, and a drop shadow. One shape per call; call per element per frame.

   RECIPES are the approved Drive material parameter sets (cap, capPair,
   capSel, strip), copied UNMODIFIED - same keys, same values, same merge
   order as the reference. Do not tune them per component. */

export type SDF = (px: number, py: number) => number;
export type GlassShape = Record<string, any> & { sdf: SDF; x0: number; y0: number; x1: number; y1: number };

export function sdfRR(cx: number, cy: number, hw: number, hh: number, r: number): SDF {
  return function (px: number, py: number) {
    const dx = Math.max(Math.abs(px - cx) - (hw - r), 0), dy = Math.max(Math.abs(py - cy) - (hh - r), 0);
    return Math.hypot(dx, dy) - r;
  };
}

export function sdfCirc(cx: number, cy: number, r: number): SDF {
  return function (px: number, py: number) {
    return Math.hypot(px - cx, py - cy) - r;
  };
}

// exact rounded-rect distance (negative depth inside); sdfRR above keeps the flat interior used by older items
export function sdfRRx(cx: number, cy: number, hw: number, hh: number, r: number): SDF {
  return function (px: number, py: number) {
    const qx = Math.abs(px - cx) - (hw - r), qy = Math.abs(py - cy) - (hh - r);
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  };
}

const _scr: HTMLCanvasElement[] = [];
function scratchCv(i: number) { return _scr[i] || (_scr[i] = document.createElement("canvas")); }
export function glass4(s: CanvasRenderingContext2D, sc: HTMLCanvasElement, W: number, H: number, shape: GlassShape) {
  const { sdf, x0, y0, x1, y1, et = 6, rimPow = 2.1, refrRim = 34, refrBase = 6, kR = 1.12, kB = 0.88,
    tint = [20, 20, 24], tintMix = 0.35, frost = 8, frostMix = 0.6,
    fresPow = 2.6, fresK = 0.42, n3K = 1.35,
    sp1L = [-0.45, -0.75, 0.55], sp1Pow = 42, sp1K = 0.95, sp2L = [0.55, 0.68, 0.48], sp2Pow = 28, sp2K = 0.65,
    rimT = 66, rimB = 41, rimR = 9, rimL = -31, rimW = 1.1, brGlow = 0, brGX = 0, brGY = 0, brGR = 10,
    menK = -8, menD0 = 1.2, menD1 = 4.5, glossK = 0,
    shadowK = 0, shadowDX = 0, shadowDY = 0, shadowBlur = 10,
    nearest = false, menMode = 0 } = shape; // nearest: point-sample the backdrop; menMode: 0 symmetric, 1 top-weighted, 2 bottom-weighted band

  // Only the pixels the lens can touch are read, blurred and written back (was: the whole canvas).
  const M = Math.ceil(Math.max(shadowK > 0 ? 30 + shadowBlur + Math.hypot(shadowDX, shadowDY) : 0, (refrRim + refrBase) * Math.max(1, kR, kB) + 3) + frost * 2 + 4);
  const rx = Math.max(0, Math.floor(x0 - M)), ry = Math.max(0, Math.floor(y0 - M));
  const rw = Math.min(W, Math.ceil(x1 + M)) - rx, rh = Math.min(H, Math.ceil(y1 + M)) - ry;
  if (rw <= 0 || rh <= 0) return;
  function blurred(img: HTMLCanvasElement, down: number) {
    const b = scratchCv(0), o = scratchCv(1);
    b.width = Math.max(2, Math.round(rw / down)); b.height = Math.max(2, Math.round(rh / down));
    const bc = b.getContext("2d", { willReadFrequently: true })!; bc.imageSmoothingEnabled = true; bc.clearRect(0, 0, b.width, b.height); bc.drawImage(img, rx, ry, rw, rh, 0, 0, b.width, b.height);
    o.width = rw; o.height = rh;
    const oc = o.getContext("2d", { willReadFrequently: true })!; oc.imageSmoothingEnabled = true; oc.clearRect(0, 0, rw, rh); oc.drawImage(b, 0, 0, rw, rh);
    return oc.getImageData(0, 0, rw, rh);
  }

  // drop shadow pass (under the shape)
  const sharp = s.getImageData(rx, ry, rw, rh), blur = blurred(sc, frost);
  const out = s.getImageData(rx, ry, rw, rh);
  const S = sharp.data, B = blur.data, O = out.data;
  if (shadowK > 0) {
    for (let py = Math.max(ry, Math.floor(y0 - 30)); py <= Math.min(ry + rh - 1, Math.ceil(y1 + 30)); py++) for (let px = Math.max(rx, Math.floor(x0 - 30)); px <= Math.min(rx + rw - 1, Math.ceil(x1 + 30)); px++) {
      const d = sdf(px - shadowDX, py - shadowDY);
      if (d >= shadowBlur) continue;
      const m = Math.max(0, 1 - Math.max(0, d) / shadowBlur) * shadowK * (d < 0 ? 0.4 : 1);
      const idx = ((py - ry) * rw + (px - rx)) * 4;
      O[idx] = S[idx] * (1 - m); O[idx + 1] = S[idx + 1] * (1 - m); O[idx + 2] = S[idx + 2] * (1 - m);
    }
    s.putImageData(out, rx, ry);
    S.set(O);
    const bl2 = blurred(sc, frost); B.set(bl2.data);
  }
  // Deep interior = frost + tint only (no refraction, fresnel or bands left); see horizonx/glass-engine.ts.
  const fastD = (glossK > 0 || brGlow > 0) ? 1e9 : Math.max(et + 1, (menD0 + menD1) / 2 + 5 * ((menD1 - menD0) / 2), 16);
  const L1 = Math.hypot(...sp1L), l1 = [sp1L[0] / L1, sp1L[1] / L1, sp1L[2] / L1];
  const L2 = Math.hypot(...sp2L), l2 = [sp2L[0] / L2, sp2L[1] / L2, sp2L[2] / L2];
  const _h1l = Math.hypot(l1[0], l1[1], l1[2] + 1), _h2l = Math.hypot(l2[0], l2[1], l2[2] + 1);
  const SPEC_C = 255 * (Math.pow(Math.max(0, (l1[2] + 1) / _h1l), sp1Pow) * sp1K + Math.pow(Math.max(0, (l2[2] + 1) / _h2l), sp2Pow) * sp2K);
  const sam = nearest ? (data: Uint8ClampedArray, sx: number, sy: number, ch: number) => {
    const ix = Math.min(rw - 1, Math.max(0, Math.round(sx - rx))), iy = Math.min(rh - 1, Math.max(0, Math.round(sy - ry)));
    return data[(iy * rw + ix) * 4 + ch];
  } : (data: Uint8ClampedArray, sx: number, sy: number, ch: number) => {
    sx -= rx; sy -= ry;
    const x0 = Math.max(0, Math.min(rw - 2, Math.floor(sx))), y0 = Math.max(0, Math.min(rh - 2, Math.floor(sy)));
    const fx = Math.min(1, Math.max(0, sx - x0)), fy = Math.min(1, Math.max(0, sy - y0));
    const i00 = (y0 * rw + x0) * 4 + ch, i10 = i00 + 4, i01 = i00 + rw * 4, i11 = i01 + 4;
    return (data[i00] * (1 - fx) + data[i10] * fx) * (1 - fy) + (data[i01] * (1 - fx) + data[i11] * fx) * fy;
  };
  for (let py = Math.floor(Math.max(0, y0)); py <= Math.min(H - 1, Math.ceil(y1)); py++) for (let px = Math.floor(Math.max(0, x0)); px <= Math.min(W - 1, Math.ceil(x1)); px++) {
    const d = sdf(px + 0.5, py + 0.5);
    if (d >= 2.2) continue;
    const idx = ((py - ry) * rw + (px - rx)) * 4;
    const depth = Math.max(0, -d);
    if (depth > fastD) {
      const spc = SPEC_C * 0.5, tm = 1 - tintMix;
      O[idx] = Math.min(255, Math.max(0, (S[idx] * (1 - frostMix) + B[idx] * frostMix) * tm + tint[0] * tintMix + spc));
      O[idx + 1] = Math.min(255, Math.max(0, (S[idx + 1] * (1 - frostMix) + B[idx + 1] * frostMix) * tm + tint[1] * tintMix + spc));
      O[idx + 2] = Math.min(255, Math.max(0, (S[idx + 2] * (1 - frostMix) + B[idx + 2] * frostMix) * tm + tint[2] * tintMix + spc));
      continue;
    }
    const gx = (sdf(px + 1.5, py + 0.5) - sdf(px - 1.5, py + 0.5)) * 0.5;
    const gy = (sdf(px + 0.5, py + 1.5) - sdf(px + 0.5, py - 1.5)) * 0.5;
    const gl = Math.hypot(gx, gy) || 1;
    const nx = gx / gl, ny = gy / gl;
    // rim-slope method: edgeFactor/rimSlope drive bend + highlights
    const edgeFactor = Math.min(1, Math.max(0, depth / et));
    const rimSlope = Math.pow(1 - edgeFactor, rimPow);
    const n2x = nx * rimSlope, n2y = ny * rimSlope;
    const baseRefract = refrRim * rimSlope + refrBase * (1 - edgeFactor);
    const sr = sam(S, px - n2x * baseRefract * kR, py - n2y * baseRefract * kR, 0);
    const sg = sam(S, px - n2x * baseRefract, py - n2y * baseRefract, 1);
    const sb2 = sam(S, px - n2x * baseRefract * kB, py - n2y * baseRefract * kB, 2);
    const fr = sam(B, px - n2x * baseRefract, py - n2y * baseRefract, 0), fg = sam(B, px - n2x * baseRefract, py - n2y * baseRefract, 1), fb = sam(B, px - n2x * baseRefract, py - n2y * baseRefract, 2);
    const fm = frostMix * Math.min(1, Math.max(0, (depth - 2) / 6));
    let rr_ = sr * (1 - fm) + fr * fm, gg = sg * (1 - fm) + fg * fm, bb = sb2 * (1 - fm) + fb * fm;
    // slight tint
    rr_ = rr_ * (1 - tintMix) + tint[0] * tintMix; gg = gg * (1 - tintMix) + tint[1] * tintMix; bb = bb * (1 - tintMix) + tint[2] * tintMix;
    // meniscus inner band (signed; strongest at top, shallow on sides/bottom)
    const men = Math.exp(-Math.pow((depth - (menD0 + menD1) / 2) / ((menD1 - menD0) / 2), 2)) * (menMode === 1 ? 0.45 + 0.55 * Math.max(0, ny) : menMode === 2 ? 0.35 + 0.65 * Math.max(0, -ny) : 0.35 + 0.65 * Math.abs(ny));
    rr_ += menK * men; gg += menK * men; bb += menK * men;
    // 3D normal for shading
    const n3x = n2x * n3K, n3y = n2y * n3K;
    const n3z = Math.sqrt(Math.max(0.02, 1 - n3x * n3x - n3y * n3y));
    const nl = Math.hypot(n3x, n3y, n3z);
    const Nx = n3x / nl, Ny = n3y / nl, Nz = n3z / nl;
    // fresnel
    const fres = Math.pow(1 - Nz, fresPow) * fresK;
    rr_ += 255 * fres; gg += 255 * fres; bb += 255 * fres;
    // dual speculars (half-vector)
    const h1x = l1[0], h1y = l1[1], h1z = l1[2] + 1, h1l = Math.hypot(h1x, h1y, h1z);
    const d1 = (Nx * h1x + Ny * h1y + Nz * h1z) / h1l;
    const s1 = Math.pow(Math.max(0, d1), sp1Pow) * sp1K * (0.15 + 0.85 * Math.abs(nx));
    const h2x = l2[0], h2y = l2[1], h2z = l2[2] + 1, h2l = Math.hypot(h2x, h2y, h2z);
    const d2 = (Nx * h2x + Ny * h2y + Nz * h2z) / h2l;
    const s2 = Math.pow(Math.max(0, d2), sp2Pow) * sp2K * (0.15 + 0.85 * Math.abs(nx));
    rr_ += 255 * (s1 + s2); gg += 255 * (s1 + s2); bb += 255 * (s1 + s2);
    // directional outer rim line
    const rimDir = rimT * (1 - Math.min(1, Math.abs(nx) * 1.4)) * Math.max(0, -ny) + rimB * Math.max(0, ny) + rimL * Math.max(0, -nx) + rimR * Math.max(0, nx);
    const brg = brGlow > 0 ? brGlow * 255 * Math.exp(-(Math.pow(px - brGX, 2) + Math.pow(py - brGY, 2)) / (brGR * brGR)) : 0;
    const rimBand = Math.exp(-Math.pow((d + 0.5) / rimW, 2)) * (d < 0.4 ? 1 : 0);
    // top gloss sweep
    if (glossK > 0) { const gl2 = glossK * Math.max(0, -ny) * Math.exp(-Math.max(0, depth - 2) / et); rr_ += 255 * gl2 * 0.2; gg += 255 * gl2 * 0.2; bb += 255 * gl2 * 0.2; }
    const cov = Math.min(1, Math.max(0, (0.2 - d) / 1.2));
    rr_ = S[idx] * (1 - cov) + rr_ * cov + rimDir * rimBand + brg;
    gg = S[idx + 1] * (1 - cov) + gg * cov + rimDir * rimBand + brg;
    bb = S[idx + 2] * (1 - cov) + bb * cov + rimDir * rimBand + brg;
    O[idx] = Math.min(255, Math.max(0, rr_)); O[idx + 1] = Math.min(255, Math.max(0, gg)); O[idx + 2] = Math.min(255, Math.max(0, bb));
  }
  s.putImageData(out, rx, ry);
}

/* Approved Drive material recipes, UNMODIFIED (same keys, values and merge
   order as the reference implementation). */
/* Reference-lens recipes (Bandi 2026-11-29, "all will look like the profile card and the tabs"):
   near-clear lens over the black stage, sharp bright rim, strong edge refraction, inner highlight. */
const cap = {
  tint: [14, 16, 22], tintMix: 0.10, frost: 1.5, frostMix: 0.10, et: 14, rimPow: 1.8, refrRim: 52, refrBase: 5,
  fresPow: 2.2, fresK: 0.22, sp1K: 1.1, sp2K: 0.7,
  rimT: 200, rimB: 120, rimL: 110, rimR: 120, rimW: 1.2, menK: -2, menD0: 2, menD1: 6,
  shadowK: 0.5, shadowDX: 0, shadowDY: 10, shadowBlur: 28,
};
const capPair = Object.assign({}, cap, { tint: [6, 7, 10], tintMix: 0.78, frost: 3, frostMix: 0.7, refrRim: 22, refrBase: 2, rimT: 150, rimB: 70, rimL: 60, rimR: 70, rimW: 1.0, sp1K: 0.35, sp2K: 0.25, shadowK: 0.35 });
const capSel = Object.assign({}, cap, { tint: [255, 255, 255], tintMix: 0.06, frostMix: 0.04, refrRim: 62, rimT: 255, rimB: 170, rimL: 150, rimR: 160, rimW: 1.5 });
const strip = Object.assign({}, capPair, { tintMix: 0.82, shadowK: 0.3 });

const PANEL_LOOK = { tint: [6, 7, 10], tintMix: 0.80, frost: 3, frostMix: 0.75, refrRim: 22, refrBase: 2 };

export const RECIPES = { cap, capPair, capSel, strip };

/* Theme-aware synthetic backdrop. Colours come only from site theme
   variables; the scene gives the glass something to refract. */
function token(name: string, fallback: string): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `hsl(${v})` : fallback;
}

export function paintBackdrop(s: CanvasRenderingContext2D, W: number, H: number, _dark?: boolean) {
  // Black graphic stage (Bandi 2026-11-29 reference): a black field with bold
  // colourful line and flat shapes so the lens refracts something real.
  // Same stage in every theme; no purple or violet.
  s.fillStyle = "#050506"; s.fillRect(0, 0, W, H);
  const sz = Math.max(60, Math.min(120, H * 0.7));
  const lw = Math.max(4, sz * 0.045);
  s.lineCap = "round"; s.lineJoin = "round";
  const arch = (cx: number, cy: number, r: number, col: string) => {
    s.strokeStyle = col; s.lineWidth = lw;
    s.beginPath(); s.moveTo(cx - r, cy + r * 1.4); s.lineTo(cx - r, cy); s.arc(cx, cy, r, Math.PI, 0); s.lineTo(cx + r, cy + r * 1.4); s.stroke();
  };
  const bolt = (cx: number, cy: number, k: number) => {
    const pts = [[-0.5, -0.1], [0.05, -1], [0.1, -0.4], [0.55, -0.55], [0.05, 0.9], [-0.02, 0.2]];
    s.beginPath(); pts.forEach(([x, y], i) => (i ? s.lineTo(cx + x * k, cy + y * k) : s.moveTo(cx + x * k, cy + y * k))); s.closePath();
    s.fillStyle = "#ffffff"; s.fill(); s.strokeStyle = "#38bdf8"; s.lineWidth = lw * 0.9; s.stroke();
  };
  const wedge = (cx: number, cy: number, k: number) => {
    const cols = ["#f97316", "#facc15", "#fb923c"];
    cols.forEach((c, i) => {
      s.beginPath(); s.moveTo(cx - k * 0.1 + i * k * 0.22, cy + k * 0.8); s.lineTo(cx + k * 0.25 + i * k * 0.22, cy - k * 0.7); s.lineTo(cx + k * 0.55 + i * k * 0.22, cy + k * 0.8); s.closePath();
      s.fillStyle = c; s.fill();
    });
  };
  const rainbow = (cx: number, cy: number, r: number) => {
    ["#facc15", "#fb7185", "#22d3ee", "#f97316"].forEach((c, i) => { s.strokeStyle = c; s.lineWidth = lw * 1.4; s.beginPath(); s.arc(cx, cy, r - i * lw * 1.7, Math.PI, 0); s.stroke(); });
  };
  const wave = (cx: number, cy: number, k: number) => {
    s.strokeStyle = "#34d399"; s.lineWidth = lw; s.beginPath();
    for (let i = 0; i <= 24; i++) { const x = cx - k + (i / 24) * k * 2, y = cy + Math.sin(i * 0.9) * k * 0.18; i ? s.lineTo(x, y) : s.moveTo(x, y); }
    s.stroke();
  };
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const step = sz * 1.15;
  let kind = 0;
  for (let x = -sz * 0.2; x < W + sz * 0.5; x += step, kind++) {
    const cy = H * (0.25 + rnd() * 0.55);
    const cx = x + rnd() * sz * 0.4;
    switch (kind % 6) {
      case 0: arch(cx, cy - sz * 0.15, sz * 0.5, "#fb7185"); arch(cx, cy - sz * 0.15, sz * 0.34, "#fb7185"); arch(cx, cy - sz * 0.15, sz * 0.18, "#fb7185"); break;
      case 1: bolt(cx, cy, sz * 0.55); break;
      case 2: wedge(cx, cy, sz * 0.7); break;
      case 3: rainbow(cx, cy + sz * 0.3, sz * 0.5); break;
      case 4: wave(cx, cy, sz * 0.55); bolt(cx + sz * 0.5, cy - sz * 0.1, sz * 0.3); break;
      default: arch(cx, cy, sz * 0.4, "#38bdf8"); arch(cx, cy, sz * 0.26, "#ffffff"); break;
    }
  }
}

export const GLASS_STAGE_REPAINT = "glass-stage-repaint";

export type SpringRect = { left: number; top: number; width: number; height: number; id?: string };

/* Shared-layout spring for selection lenses (Bandi: continuous motion while
   moving - no jump, no stop). Each lens is a damped spring per field, so
   retargeting mid-flight carries velocity and the indicator never halts.
   Lenses match by id (positionally without ids); added lenses grow from
   their own centre, removed lenses shrink into their centre then drop. The
   first non-empty population is instant (no grow-in on mount). Frames
   repaint the stage through the GLASS_STAGE_REPAINT window event instead of
   React state, so animation never re-renders the tree or re-creates stage
   observers. Returns a STABLE live reference, mutated each frame - read it
   inside draw, never during render. */
type Lens = {
  id?: string;
  l: number; t: number; w: number; h: number;
  vl: number; vt: number; vw: number; vh: number;
  dying: boolean;
  target: SpringRect;
};

const SPR_K = 200, SPR_C = 27, SPR_EPS = 0.4;

function lensFrom(r: SpringRect, zero: boolean): Lens {
  return {
    id: r.id,
    l: zero ? r.left + r.width / 2 : r.left,
    t: zero ? r.top + r.height / 2 : r.top,
    w: zero ? 0 : r.width,
    h: zero ? 0 : r.height,
    vl: 0, vt: 0, vw: 0, vh: 0,
    dying: false,
    target: r,
  };
}

function useSpringCore(targets: SpringRect[], publish: (lenses: Lens[]) => void): void {
  const lenses = useRef<Lens[]>([]);
  const raf = useRef(0);
  const last = useRef(0);
  const populated = useRef(false);
  const targetsRef = useRef(targets);
  targetsRef.current = targets;
  const publishRef = useRef(publish);
  publishRef.current = publish;

  const repaint = () => {
    publishRef.current(lenses.current);
    window.dispatchEvent(new Event(GLASS_STAGE_REPAINT));
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - last.current) / 1000));
    last.current = now;
    let alive = false;
    const keep: Lens[] = [];
    for (const ln of lenses.current) {
      const tg = ln.target;
      const step = (v: number, vel: number, tv: number): [number, number] => {
        const a = SPR_K * (tv - v) - SPR_C * vel;
        vel += a * dt;
        v += vel * dt;
        return [v, vel];
      };
      [ln.l, ln.vl] = step(ln.l, ln.vl, tg.left);
      [ln.t, ln.vt] = step(ln.t, ln.vt, tg.top);
      [ln.w, ln.vw] = step(ln.w, ln.vw, ln.dying ? 0 : tg.width);
      [ln.h, ln.vh] = step(ln.h, ln.vh, ln.dying ? 0 : tg.height);
      if (ln.dying) {
        if (Math.abs(ln.w) < 0.8 && Math.abs(ln.h) < 0.8 && Math.abs(ln.vw) < 3 && Math.abs(ln.vh) < 3) continue;
        alive = true;
        keep.push(ln);
        continue;
      }
      const dist = Math.abs(tg.left - ln.l) + Math.abs(tg.top - ln.t) + Math.abs(tg.width - ln.w) + Math.abs(tg.height - ln.h);
      const speed = Math.abs(ln.vl) + Math.abs(ln.vt) + Math.abs(ln.vw) + Math.abs(ln.vh);
      if (dist > SPR_EPS || speed > SPR_EPS) {
        alive = true;
      } else {
        ln.l = tg.left; ln.t = tg.top; ln.w = tg.width; ln.h = tg.height;
        ln.vl = ln.vt = ln.vw = ln.vh = 0;
      }
      keep.push(ln);
    }
    lenses.current = keep;
    repaint();
    if (alive) raf.current = requestAnimationFrame(tick);
    else raf.current = 0;
  };

  const key = JSON.stringify(targets);
  useEffect(() => {
    const ts = targetsRef.current.filter((t) => t.width > 0 && t.height > 0);
    if (!populated.current) {
      if (ts.length > 0) {
        populated.current = true;
        lenses.current = ts.map((t) => lensFrom(t, false));
        repaint();
      }
      return;
    }
    const used = new Set<Lens>();
    ts.forEach((t, i) => {
      let ln: Lens | undefined;
      if (t.id != null) {
        ln = lenses.current.find((l) => !used.has(l) && l.id === t.id);
      } else {
        const free = lenses.current.filter((l) => !used.has(l) && !l.dying);
        ln = free[i] ?? lenses.current.filter((l) => !used.has(l))[0];
      }
      if (ln) {
        used.add(ln);
        ln.dying = false;
        ln.id = t.id;
        ln.target = t;
      } else {
        const nl = lensFrom(t, true);
        lenses.current.push(nl);
        used.add(nl);
      }
    });
    for (const ln of lenses.current) {
      if (!used.has(ln) && !ln.dying) {
        ln.dying = true;
        ln.target = { left: ln.l + ln.w / 2, top: ln.t + ln.h / 2, width: 0, height: 0, id: ln.id };
      }
    }
    repaint();
    if (!raf.current && lenses.current.length > 0) {
      last.current = performance.now();
      raf.current = requestAnimationFrame(tick);
    }
  }, [key]);
}

/* Live array of selection lenses; read inside draw (for..of safe). */
export function useSpringRects(targets: SpringRect[]): SpringRect[] {
  const out = useRef<SpringRect[]>([]);
  useSpringCore(targets, (lenses) => {
    const arr = out.current;
    arr.length = lenses.length;
    for (let i = 0; i < lenses.length; i++) {
      const ln = lenses[i];
      const o = arr[i] ?? (arr[i] = { left: 0, top: 0, width: 0, height: 0 });
      o.left = ln.l; o.top = ln.t; o.width = Math.max(0, ln.w); o.height = Math.max(0, ln.h); o.id = ln.id;
    }
  });
  return out.current;
}

/* Live single selection lens (width/height 0 while absent); read inside draw. */
export function useSpringRect(target: SpringRect): SpringRect {
  const out = useRef<SpringRect>({ left: 0, top: 0, width: 0, height: 0 });
  useSpringCore([target], (lenses) => {
    const o = out.current;
    const ln = lenses.find((l) => !l.dying) ?? lenses[0];
    if (ln) {
      o.left = ln.l; o.top = ln.t; o.width = Math.max(0, ln.w); o.height = Math.max(0, ln.h); o.id = ln.id;
    } else {
      o.left = 0; o.top = 0; o.width = 0; o.height = 0; o.id = undefined;
    }
  });
  return out.current;
}

export interface StageCtx {
  s: CanvasRenderingContext2D;
  W: number;
  H: number;
  dark: boolean;
  glass4: (shape: GlassShape) => void;
  sdfRR: typeof sdfRR;
  sdfCirc: typeof sdfCirc;
}

const _stageQ: Array<() => void> = []; let _stageRaf = 0;
function enqueueStagePaint(fn: () => void) {
  _stageQ.push(fn);
  if (_stageRaf) return;
  const pump = () => {
    _stageRaf = 0;
    const t0 = performance.now();
    while (_stageQ.length && (performance.now() - t0 < 7)) (_stageQ.shift() as () => void)();
    if (_stageQ.length) _stageRaf = requestAnimationFrame(pump);
  };
  _stageRaf = requestAnimationFrame(pump);
}

/* Canvas glass surface: paints a theme backdrop, then the caller's glass
   shapes, behind an HTML overlay (children). Re-renders on resize and on
   theme class changes. */
export function GlassStage({ height = 120, draw, className, style, children, ariaLabel }: {
  height?: number;
  draw: (ctx: StageCtx) => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ariaLabel?: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    const box = boxRef.current, cv = cvRef.current;
    if (!box || !cv) return;
    // Overlay text that sits beside the stage (not inside it) must also read as dark-theme ink on the black stage.
    const par = box.parentElement;
    if (par && /(^|\s)g[a-z0-9]{1,6}-[a-z-]*(wrap|root|card|box|panel|stage|demo)/.test(par.className || "")) par.classList.add("dark");
    // Cheap-by-default: a stage paints only while near the viewport, first paints are spread over
    // frames (time budget), and a stage never repaints for a size it already shows.
    let visible = typeof IntersectionObserver === "undefined", dirty = true, queued = false, lastKey = "", alive = true;
    const sc = document.createElement("canvas");
    const s = sc.getContext("2d", { willReadFrequently: true });
    const render = () => {
      queued = false;
      if (!alive || !s) return;
      const W = Math.max(2, box.clientWidth), H = Math.max(2, box.clientHeight);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const key = W + "x" + H + "@" + dpr;
      if (key === lastKey && !dirty) return;
      lastKey = key; dirty = false;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sc.width = W; sc.height = H;
      const dark = true; // black stage: dark variants (white ink) everywhere
      paintBackdrop(s, W, H, dark);
      drawRef.current({ s, W, H, dark, glass4: (shape: GlassShape) => {
        // Panels (tall surfaces) get the dark frosted treatment so text stays readable; small lenses stay clear.
        const big = shape.y1 - shape.y0 > 96 && (shape.tintMix ?? 0) < 0.5;
        glass4(s, sc, W, H, big ? { ...shape, ...PANEL_LOOK } : shape);
      }, sdfRR, sdfCirc });
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(sc, 0, 0);
    };
    const request = () => {
      if (!visible) { dirty = true; return; }
      if (queued) return;
      queued = true; enqueueStagePaint(render);
    };
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((es) => { const v = es[es.length - 1].isIntersecting; if (v && !visible) { visible = true; request(); } else visible = v; }, { rootMargin: "300px" });
      io.observe(box);
    } else request();
    const ro = new ResizeObserver(() => { dirty = true; request(); }); ro.observe(box);
    const onRepaint = () => { dirty = true; request(); };
    window.addEventListener(GLASS_STAGE_REPAINT, onRepaint);
    return () => { alive = false; io?.disconnect(); ro.disconnect(); window.removeEventListener(GLASS_STAGE_REPAINT, onRepaint); };
  }, []);
  return (
    <div ref={boxRef} className={"dark" + (className ? " " + className : "")} data-glass-stage="" style={{ position: "relative", width: "100%", height, overflow: "hidden", borderRadius: 16, ...style }} role={ariaLabel ? "img" : undefined} aria-label={ariaLabel}>
      <canvas ref={cvRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children}
    </div>
  );
}
