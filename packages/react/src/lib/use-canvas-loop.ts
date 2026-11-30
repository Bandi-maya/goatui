import * as React from "react";

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Read a --goat-* colour token as an `hsl(...)` string with alpha, for canvas drawing. */
export function readToken(el: Element, token: string, alpha = 1): string {
  const raw = typeof getComputedStyle === "function" ? getComputedStyle(el).getPropertyValue(`--goat-${token}`).trim() : "";
  return raw ? `hsl(${raw} / ${alpha})` : `rgba(128,128,128,${alpha})`;
}

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  /** Seconds since the loop started. */
  time: number;
  canvas: HTMLCanvasElement;
}

/**
 * Sizes a canvas to its box (device pixel ratio aware) and calls `draw` each frame.
 * Reduced motion draws one still frame. The loop stops when the canvas unmounts or is off screen tab.
 */
export function useCanvasLoop(draw: (f: CanvasFrame) => void, deps: React.DependencyList = [], animate = true) {
  const ref = React.useRef<HTMLCanvasElement | null>(null);
  const drawRef = React.useRef(draw);
  drawRef.current = draw;
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext?.("2d");
    if (!ctx) return;
    const still = !animate || prefersReducedMotion();
    let raf = 0;
    let start = 0;
    let w = 0;
    let h = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      w = r.width || canvas.clientWidth || 300;
      h = r.height || canvas.clientHeight || 150;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (t: number) => {
      if (!start) start = t;
      ctx.clearRect(0, 0, w, h);
      drawRef.current({ ctx, width: w, height: h, time: (t - start) / 1000, canvas });
      if (!still) raf = requestAnimationFrame(frame);
    };
    size();
    raf = requestAnimationFrame(frame);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { size(); if (still) frame(start || 0); }) : null;
    ro?.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, ...deps]);
  return ref;
}
