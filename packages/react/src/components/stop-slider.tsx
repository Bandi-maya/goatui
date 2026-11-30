"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StopSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  stops: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  "aria-label": string;
}

/** Drag a handle along labelled stops, or tap a label. Arrow keys step. */
const StopSlider = React.forwardRef<HTMLDivElement, StopSliderProps>(
  ({ stops, value, defaultValue, onValueChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? stops[0]);
    const current = value ?? inner;
    const i = Math.max(0, stops.indexOf(current));
    const last = stops.length - 1;
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 420, damping: 32 } as const);
    const set = (k: number) => {
      const s = stops[Math.max(0, Math.min(last, k))];
      if (s === current) return;
      if (value === undefined) setInner(s);
      onValueChange?.(s);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(Math.round(((x - r.left) / r.width) * last));
    };
    const pct = (k: number) => `${last === 0 ? 0 : (k / last) * 100}%`;
    return (
      <div ref={ref} className={cn("w-full max-w-xs px-4", className)} {...props}>
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" initial={false} animate={{ width: pct(i) }} transition={spring} />
          {stops.map((s, k) => (
            <span key={s} className={cn("absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full", k <= i ? "bg-primary" : "bg-border")} style={{ left: pct(k) }} />
          ))}
          <motion.button
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={last}
            aria-valuenow={i}
            aria-valuetext={stops[i]}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                set(i + 1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                set(i - 1);
              }
            }}
            className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            initial={false}
            animate={{ left: pct(i) }}
            transition={spring}
          />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
          {stops.map((s, k) => (
            <button key={s} type="button" tabIndex={-1} onClick={() => set(k)} className={cn("min-h-11", k === i && "font-semibold text-foreground")}>
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
StopSlider.displayName = "StopSlider";

export { StopSlider };
