"use client";

import * as React from "react";

/* Internal motion helpers shared by the object cards. Not exported from index.ts. */

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

export interface SpringConfig {
  stiffness?: number;
  damping?: number;
}

/** One spring-driven number. Snaps to the target under reduced motion. */
export function useSpring(target: number, cfg: SpringConfig = {}): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = React.useState(target);
  const state = React.useRef({ x: target, v: 0 });
  const targetRef = React.useRef(target);
  targetRef.current = target;
  const k = cfg.stiffness ?? 170;
  const d = cfg.damping ?? 22;

  React.useEffect(() => {
    if (reduced || typeof requestAnimationFrame === "undefined") {
      state.current = { x: targetRef.current, v: 0 };
      setValue(targetRef.current);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.034);
      last = now;
      const s = state.current;
      const t = targetRef.current;
      s.v += (-k * (s.x - t) - d * s.v) * dt;
      s.x += s.v * dt;
      if (Math.abs(s.x - t) < 0.005 && Math.abs(s.v) < 0.005) {
        s.x = t;
        s.v = 0;
        setValue(t);
        return;
      }
      setValue(s.x);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, k, d, reduced]);
  return value;
}

/** Pointer tilt: rotateX/rotateY springs plus a glare position. Hover-capable pointers only in effect. */
export function useTilt(maxDeg = 9, scale = 1.015) {
  const [t, setT] = React.useState({ nx: 0, ny: 0, lift: 0 });
  const rx = useSpring(-t.ny * maxDeg, { stiffness: 320, damping: 26 });
  const ry = useSpring(t.nx * maxDeg, { stiffness: 320, damping: 26 });
  const lift = useSpring(t.lift, { stiffness: 300, damping: 24 });
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));
    setT({ nx: clamp(((e.clientX - r.left) / r.width) * 2 - 1), ny: clamp(((e.clientY - r.top) / r.height) * 2 - 1), lift: 1 });
  };
  const onPointerLeave = () => setT({ nx: 0, ny: 0, lift: 0 });
  const tiltStyle: React.CSSProperties = {
    transform: `perspective(950px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) scale(${(1 + (scale - 1) * lift).toFixed(4)})`,
  };
  const glareStyle: React.CSSProperties = {
    opacity: lift * 0.5,
    background: `oklch(1 0 0 / 0.6)`,
  };
  return { tiltStyle, glareStyle, handlers: { onPointerMove, onPointerLeave } };
}

/** Spring flip between two faces (0 / 180 deg). `flipped` can be controlled. */
export function useFlip(controlled?: boolean, onChange?: (flipped: boolean) => void) {
  const [inner, setInner] = React.useState(false);
  const flipped = controlled ?? inner;
  const ry = useSpring(flipped ? 180 : 0, { stiffness: 150, damping: 14 });
  const set = (next: boolean) => {
    if (controlled === undefined) setInner(next);
    onChange?.(next);
  };
  return { flipped, ry, set, toggle: () => set(!flipped) };
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Decorative barcode drawn in currentColor. */
export function Barcode({ seed, className }: { seed: number; className?: string }) {
  const bars = React.useMemo(() => {
    const rnd = mulberry32(seed);
    return Array.from({ length: 42 }, () => 1 + Math.floor(rnd() * 4));
  }, [seed]);
  return (
    <span className={className} aria-hidden="true" style={{ display: "inline-flex", alignItems: "stretch", gap: 2, height: 56 }}>
      {bars.map((w, i) => (
        <i key={i} style={{ width: w, background: "currentColor" }} />
      ))}
    </span>
  );
}

export function QrCode({ seed, size = 84, className }: { seed: number; size?: number; className?: string }) {
  const cells = React.useMemo(() => {
    const rnd = mulberry32(seed);
    const n = 21;
    const g: boolean[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => rnd() > 0.52));
    const finder = (r0: number, c0: number) => {
      for (let r = 0; r < 7; r++)
        for (let c = 0; c < 7; c++) {
          const edge = r === 0 || r === 6 || c === 0 || c === 6;
          const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          g[r0 + r][c0 + c] = edge || core;
        }
    };
    finder(0, 0);
    finder(0, 14);
    finder(14, 0);
    return g;
  }, [seed]);
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 21 21" role="img" aria-label="QR code">
      {cells.flatMap((row, r) => row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="currentColor" /> : null)))}
    </svg>
  );
}

/** Pointer drag with springy follow and spring return. Arrow keys move it, Escape returns it. */
export function useDrag(onRelease?: (x: number, y: number) => { x: number; y: number } | void) {
  const [target, setTarget] = React.useState({ x: 0, y: 0 });
  const [held, setHeld] = React.useState(false);
  const drag = React.useRef<{ id: number; sx: number; sy: number; bx: number; by: number } | null>(null);
  const moved = React.useRef(false);
  const x = useSpring(target.x, { stiffness: 200, damping: 16 });
  const y = useSpring(target.y, { stiffness: 200, damping: 16 });
  const rot = useSpring(target.x * 0.02, { stiffness: 200, damping: 16 });

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, bx: target.x, by: target.y };
    moved.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setHeld(true);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const nx = d.bx + (e.clientX - d.sx);
    const ny = d.by + (e.clientY - d.sy);
    if (Math.abs(nx - d.bx) + Math.abs(ny - d.by) > 6) moved.current = true;
    setTarget({ x: nx, y: ny });
  };
  const end = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setHeld(false);
    const next = onRelease ? onRelease(target.x, target.y) : undefined;
    setTarget(next ?? { x: 0, y: 0 });
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const step = 12;
    if (e.key === "ArrowLeft") setTarget((t) => ({ ...t, x: t.x - step }));
    else if (e.key === "ArrowRight") setTarget((t) => ({ ...t, x: t.x + step }));
    else if (e.key === "ArrowUp") setTarget((t) => ({ ...t, y: t.y - step }));
    else if (e.key === "ArrowDown") setTarget((t) => ({ ...t, y: t.y + step }));
    else if (e.key === "Escape") setTarget({ x: 0, y: 0 });
    else return;
    e.preventDefault();
  };
  return {
    x, y, rot, held, moved, setTarget,
    dragProps: { onPointerDown, onPointerMove, onPointerUp: end, onPointerCancel: end, onKeyDown },
  };
}
