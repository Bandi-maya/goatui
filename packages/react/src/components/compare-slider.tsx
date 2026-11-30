"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, ChevronLeftIcon, ChevronRightIcon } from "./carousel-shared";

export interface CompareSliderProps extends React.HTMLAttributes<HTMLElement> {
  /** Image shown on the "before" side. */
  before: { src: string; alt: string };
  /** Image shown on the "after" side. */
  after: { src: string; alt: string };
  /** Label pinned to the left (before) side. */
  beforeLabel?: string;
  /** Label pinned to the right (after) side. */
  afterLabel?: string;
  /** Filter applied to the before image (e.g. "grayscale(1) brightness(0.82)"). */
  beforeFilter?: string;
  /** Initial divider position in percent. */
  defaultValue?: number;
  /** Controlled divider position in percent. */
  value?: number;
  /** Called when the divider moves. */
  onValueChange?: (value: number) => void;
}

/** Draggable before/after divider with a keyboard-accessible slider handle. */
const CompareSlider = React.forwardRef<HTMLElement, CompareSliderProps>(
  (
    {
      before,
      after,
      beforeLabel = "Before",
      afterLabel = "After",
      beforeFilter = "grayscale(1) brightness(0.82)",
      defaultValue = 55,
      value,
      onValueChange,
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(clamp(defaultValue, 4, 96));
    const pos = value !== undefined ? clamp(value, 4, 96) : inner;
    const boxRef = React.useRef<HTMLDivElement>(null);
    const dragging = React.useRef(false);

    const commit = (p: number) => {
      const v = clamp(p, 4, 96);
      if (value === undefined) setInner(v);
      if (v !== pos) onValueChange?.(v);
    };

    const setFromClientX = (cx: number) => {
      const el = boxRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0) commit(((cx - r.left) / r.width) * 100);
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-label={props["aria-label"] ?? "Before and after comparison"}
        {...props}
      >
        <div
          ref={boxRef}
          className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-md border border-border shadow-sm"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            setFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging.current) setFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
        >
          <img
            src={before.src}
            alt={before.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={beforeFilter ? { filter: beforeFilter } : undefined}
            draggable={false}
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
            <img src={after.src} alt={after.alt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          </div>
          {beforeLabel ? (
            <span className="absolute left-3 top-3 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground backdrop-blur-sm">
              {beforeLabel}
            </span>
          ) : null}
          {afterLabel ? (
            <span className="absolute right-3 top-3 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground backdrop-blur-sm">
              {afterLabel}
            </span>
          ) : null}
          <div
            className="absolute inset-y-0 w-0.5 bg-background shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
            style={{ left: `${pos}%`, transition: reduce ? "none" : undefined }}
          >
            <button
              type="button"
              role="slider"
              aria-label="Comparison position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") commit(pos - 4);
                else if (e.key === "ArrowRight") commit(pos + 4);
                else if (e.key === "Home") commit(4);
                else if (e.key === "End") commit(96);
              }}
              className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center">
                <ChevronLeftIcon size={14} />
                <ChevronRightIcon size={14} />
              </span>
            </button>
          </div>
        </div>
      </section>
    );
  }
);
CompareSlider.displayName = "CompareSlider";

export { CompareSlider };
