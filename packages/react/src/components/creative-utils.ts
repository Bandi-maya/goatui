import * as React from "react";

/** Crop rectangle in percent of the image (0 to 100). */
export interface CropRect { x: number; y: number; w: number; h: number }

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Move a rect by a delta in percent, keeping it inside 0..100. */
export function moveRect(r: CropRect, dx: number, dy: number): CropRect {
  return { ...r, x: clamp(r.x + dx, 0, 100 - r.w), y: clamp(r.y + dy, 0, 100 - r.h) };
}

/**
 * Resize a rect from its bottom-right corner by a delta in percent. Keeps it inside the image and at least `min` percent.
 * With `ratio` (width / height in pixels) and `containerRatio` (container width / height) the shape stays locked.
 */
export function resizeRect(r: CropRect, dw: number, dh: number, opts: { min?: number; ratio?: number; containerRatio?: number } = {}): CropRect {
  const min = opts.min ?? 5;
  let w = clamp(r.w + dw, min, 100 - r.x);
  let h = clamp(r.h + dh, min, 100 - r.y);
  if (opts.ratio && opts.containerRatio) {
    // pixel ratio = (w * cw) / (h * ch) so h% = w% * containerRatio / ratio
    const k = opts.containerRatio / opts.ratio;
    h = w * k;
    if (h > 100 - r.y) { h = 100 - r.y; w = h / k; }
    if (h < min) { h = min; w = h / k; }
    if (w > 100 - r.x) { w = 100 - r.x; h = w * k; }
  }
  return { ...r, w, h };
}

/** Clamp a number to a range. */
export const clampNumber = clamp;

/** 83.5 seconds becomes "1:23.5" when withTenths, otherwise "1:24". */
export function formatTimecode(seconds: number, withTenths = false): string {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  const whole = withTenths ? Math.floor(rest) : Math.round(rest);
  const base = `${m}:${String(whole === 60 ? 59 : whole).padStart(2, "0")}`;
  return withTenths ? `${base}.${Math.floor((rest - Math.floor(rest)) * 10)}` : base;
}

/**
 * Arrow-key navigation across elements marked data-roving inside a container.
 * `select` clicks the newly focused item (radio behaviour); leave it off for toolbars.
 */
export function useRovingKeys(opts: { select?: boolean; vertical?: boolean } = {}) {
  return React.useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    const keys = opts.vertical ? ["ArrowDown", "ArrowUp"] : ["ArrowRight", "ArrowLeft"];
    const alt = opts.vertical ? ["ArrowRight", "ArrowLeft"] : ["ArrowDown", "ArrowUp"];
    const all = [...keys, ...alt, "Home", "End"];
    if (!all.includes(e.key)) return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[data-roving]:not(:disabled)"));
    if (items.length === 0) return;
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (i === -1) return;
    e.preventDefault();
    let n = i;
    if (e.key === keys[0] || e.key === alt[0]) n = (i + 1) % items.length;
    else if (e.key === keys[1] || e.key === alt[1]) n = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") n = 0;
    else n = items.length - 1;
    items[n].focus();
    if (opts.select) items[n].click();
  }, [opts.select, opts.vertical]);
}
