"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

function keyStep(e: React.KeyboardEvent, v: number, min: number, max: number, step: number) {
  const big = step * 5;
  const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
  if (!(e.key in map)) return null;
  e.preventDefault();
  return clamp(map[e.key], min, max);
}

export interface BubbleRangeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  formatValue?: (value: number) => string;
  "aria-label": string;
}

/** A range slider whose value rides in a bubble above the thumb while you drag. */
const BubbleRange = React.forwardRef<HTMLDivElement, BubbleRangeProps>(
  ({ value, defaultValue = 40, onValueChange, min = 0, max = 100, step = 1, label, formatValue = (v) => String(v), className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const v = clamp(value ?? inner, min, max);
    const [drag, setDrag] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const set = (n: number) => {
      const s = clamp(Math.round((n - min) / step) * step + min, min, max);
      if (value === undefined) setInner(s);
      if (s !== v) onValueChange?.(s);
    };
    const fromEvent = (e: { clientX: number }) => {
      const r = track.current?.getBoundingClientRect();
      if (!r) return;
      set(min + clamp((e.clientX - r.left) / r.width, 0, 1) * (max - min));
    };
    const pct = ((v - min) / (max - min)) * 100;
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        {label && (
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
            <span className="text-sm font-semibold tabular-nums text-foreground">{formatValue(v)}</span>
          </div>
        )}
        <div
          ref={track}
          className="relative flex h-11 cursor-pointer touch-none items-center"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag(true);
            fromEvent(e);
          }}
          onPointerMove={(e) => drag && fromEvent(e)}
          onPointerUp={() => setDrag(false)}
          onPointerCancel={() => setDrag(false)}
        >
          <div className="relative h-1.5 w-full rounded-full bg-border">
            <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${pct}%` }} />
          </div>
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pct}%` }}>
            <button
              type="button"
              role="slider"
              aria-label={ariaLabel}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={v}
              aria-valuetext={formatValue(v)}
              className="relative block h-5 w-5 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onKeyDown={(e) => {
                const n = keyStep(e, v, min, max, step);
                if (n !== null) set(n);
              }}
            >
              <span
                data-show={drag}
                className={cn(
                  "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-popover px-2 py-0.5 text-xs font-semibold tabular-nums text-popover-foreground shadow transition-opacity",
                  drag ? "opacity-100" : "opacity-0"
                )}
                aria-hidden="true"
              >
                {formatValue(v)}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
);
BubbleRange.displayName = "BubbleRange";

export { BubbleRange };
