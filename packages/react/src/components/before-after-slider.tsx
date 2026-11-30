"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, ChevronLeftIcon, ChevronRightIcon } from "./carousel-shared";

export interface BeforeAfterSliderProps extends React.HTMLAttributes<HTMLElement> {
  /** Image shown under the divider (the "before" side, left). */
  before: { src: string; alt: string };
  /** Image revealed as you drag right (the "after" side). */
  after: { src: string; alt: string };
  /** Corner labels; empty string hides. */
  beforeLabel?: string;
  afterLabel?: string;
  /** Filter on the before image. */
  beforeFilter?: string;
  /** Initial divider position, 0-1. */
  defaultValue?: number;
  /** Controlled divider position, 0-1. */
  value?: number;
  /** Called when the divider moves (0-1). */
  onValueChange?: (value: number) => void;
}

/** Drag the seam to compare two versions of an image; arrow keys on the handle. */
const BeforeAfterSlider = React.forwardRef<HTMLElement, BeforeAfterSliderProps>(
  (
    {
      before,
      after,
      beforeLabel = "Before",
      afterLabel = "After",
      beforeFilter = "grayscale(1)",
      defaultValue = 0.5,
      value,
      onValueChange,
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(clamp(defaultValue, 0.02, 0.98));
    const pos = value !== undefined ? clamp(value, 0.02, 0.98) : inner;
    const box = React.useRef<HTMLDivElement>(null);
    const dragging = React.useRef(false);

    const commit = (p: number) => {
      const v = clamp(p, 0.02, 0.98);
      if (value === undefined) setInner(v);
      if (v !== pos) onValueChange?.(v);
    };

    const set = React.useCallback((clientX: number) => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0) commit((clientX - r.left) / r.width);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pos, value]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-label={props["aria-label"] ?? "Before and after comparison"}
        {...props}
      >
        <div
          ref={box}
          className="relative aspect-[16/9] touch-none overflow-hidden rounded-md border border-border bg-card shadow-sm"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            set(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && set(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <img src={after.src} alt={after.alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos * 100}%` }}>
            <img
              src={before.src}
              alt={before.alt}
              draggable={false}
              className="absolute inset-0 h-full w-full max-w-none object-cover"
              style={{ filter: beforeFilter || undefined, width: box.current?.clientWidth }}
            />
          </div>
          {beforeLabel ? (
            <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {beforeLabel}
            </span>
          ) : null}
          {afterLabel ? (
            <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {afterLabel}
            </span>
          ) : null}
          <div className="absolute inset-y-0" style={{ left: `${pos * 100}%` }}>
            <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
            <button
              type="button"
              aria-label="Comparison handle, use arrow keys"
              aria-valuenow={Math.round(pos * 100)}
              role="slider"
              aria-valuemin={0}
              aria-valuemax={100}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") commit(pos - 0.05);
                if (e.key === "ArrowRight") commit(pos + 0.05);
              }}
              className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="flex items-center gap-0.5">
                <ChevronLeftIcon size={12} strokeWidth={2.4} />
                <ChevronRightIcon size={12} strokeWidth={2.4} />
              </span>
            </button>
          </div>
        </div>
      </section>
    );
  }
);
BeforeAfterSlider.displayName = "BeforeAfterSlider";

export { BeforeAfterSlider };
