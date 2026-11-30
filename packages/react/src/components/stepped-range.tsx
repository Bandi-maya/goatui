"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface SteppedRangeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  stops: readonly string[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  label?: string;
  "aria-label": string;
}

/** A slider that snaps between named stops, with ticks and a label under each. */
const SteppedRange = React.forwardRef<HTMLDivElement, SteppedRangeProps>(
  ({ stops, value, defaultValue = 0, onValueChange, label, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const i = clamp(value ?? inner, 0, stops.length - 1);
    const [drag, setDrag] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const set = (n: number) => {
      const t = clamp(Math.round(n), 0, stops.length - 1);
      if (value === undefined) setInner(t);
      if (t !== i) onValueChange?.(t);
    };
    const fromEvent = (e: { clientX: number }) => {
      const r = track.current?.getBoundingClientRect();
      if (!r) return;
      set(clamp((e.clientX - r.left) / r.width, 0, 1) * (stops.length - 1));
    };
    const pct = (k: number) => (stops.length > 1 ? (k / (stops.length - 1)) * 100 : 0);
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        {label && (
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
            <span className="text-sm font-semibold text-foreground">{stops[i]}</span>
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
            <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${pct(i)}%` }} />
            {stops.map((s, k) => (
              <span
                key={s}
                className={cn("absolute top-1/2 h-2.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full", k <= i ? "bg-primary" : "bg-muted-foreground/40")}
                style={{ left: `${pct(k)}%` }}
                aria-hidden="true"
              />
            ))}
          </div>
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pct(i)}%` }}>
            <button
              type="button"
              role="slider"
              aria-label={ariaLabel}
              aria-valuemin={0}
              aria-valuemax={stops.length - 1}
              aria-valuenow={i}
              aria-valuetext={stops[i]}
              className={cn("block h-5 w-5 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", drag && "ring-2 ring-ring")}
              onKeyDown={(e) => {
                const map: Record<string, number> = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, Home: 0, End: stops.length - 1 };
                if (!(e.key in map)) return;
                e.preventDefault();
                set(map[e.key]);
              }}
            />
          </div>
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground" aria-hidden="true">
          {stops.map((s, k) => (
            <span key={s} className={cn(k === i && "font-semibold text-foreground")}>
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
SteppedRange.displayName = "SteppedRange";

export { SteppedRange };
