"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface StretchSegmentsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  options: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Optional readout shown in the header for the active option. */
  readout?: (option: string, index: number) => string;
  "aria-label": string;
}

/** Segmented control whose pill stretches: the leading edge races ahead, the trailing edge lags behind. */
const StretchSegments = React.forwardRef<HTMLDivElement, StretchSegmentsProps>(
  ({ label, options, value, defaultValue, onValueChange, readout, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue ?? options[0]);
    const current = value ?? inner;
    const idx = Math.max(0, options.indexOf(current));
    const prev = React.useRef(idx);
    const n = options.length;
    const L = useMotionValue((idx / n) * 100);
    const R = useMotionValue(((idx + 1) / n) * 100);
    const left = useTransform(L, (v) => `${v}%`);
    const right = useTransform(R, (v) => `${100 - v}%`);
    const btns = React.useRef<(HTMLButtonElement | null)[]>([]);
    const track = React.useRef<HTMLDivElement>(null);
    const setIdx = (i: number) => {
      const s = options[clamp(i, 0, n - 1)];
      if (s === current) return;
      if (value === undefined) setInner(s);
      onValueChange?.(s);
    };
    React.useEffect(() => {
      const fwd = idx > prev.current;
      prev.current = idx;
      const fast = { type: "spring", stiffness: 520, damping: 34 } as const;
      const slow = { type: "spring", stiffness: 160, damping: 22 } as const;
      if (reduce) {
        L.set((idx / n) * 100);
        R.set(((idx + 1) / n) * 100);
        return;
      }
      animate(L, (idx / n) * 100, fwd ? slow : fast);
      animate(R, ((idx + 1) / n) * 100, fwd ? fast : slow);
    }, [idx, reduce, L, R, n]);
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      setIdx(clamp(Math.floor(((x - r.left) / r.width) * n), 0, n - 1));
    };
    const go = (i: number) => {
      setIdx(i);
      btns.current[clamp(i, 0, n - 1)]?.focus();
    };
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        {(label || readout) && (
          <div className="mb-2 flex items-baseline justify-between">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            {readout && <output className="text-sm tabular-nums text-muted-foreground">{readout(options[idx], idx)}</output>}
          </div>
        )}
        <div
          ref={track}
          role="radiogroup"
          aria-label={ariaLabel}
          className="relative grid touch-none rounded-lg border border-border bg-secondary/40 p-1"
          style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              go(Math.min(n - 1, idx + 1));
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              go(Math.max(0, idx - 1));
            } else if (e.key === "Home") {
              e.preventDefault();
              go(0);
            } else if (e.key === "End") {
              e.preventDefault();
              go(n - 1);
            }
          }}
        >
          <motion.span
            className="pointer-events-none absolute top-1 bottom-1 rounded-md bg-background shadow-sm"
            style={{ left, right }}
            aria-hidden="true"
          />
          {options.map((p, i) => (
            <button
              key={p}
              ref={(el) => {
                btns.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={idx === i}
              tabIndex={idx === i ? 0 : -1}
              onClick={() => setIdx(i)}
              className={cn(
                "relative z-10 min-h-11 rounded-md px-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                idx === i ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
StretchSegments.displayName = "StretchSegments";

export { StretchSegments };
