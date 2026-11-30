"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface TickSliderSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  stops?: string[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (index: number) => void;
  /** Accessible name for the slider handle. */
  label?: string;
}

const DEMO_STOPS = ["Draft", "Review", "Approved", "Delivered"];

/** Drag a handle along labelled stops, or tap a stop; arrow keys step. Migration of gallery SelectBatchFR TickSliderSelect. */
const TickSliderSelect = React.forwardRef<HTMLDivElement, TickSliderSelectProps>(
  ({ stops = DEMO_STOPS, value, defaultValue = 0, onValueChange, label = "Status", className, ...props }, ref) => {
    const [i, setI] = useControllable(value, defaultValue, onValueChange);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 32 };
    const setFrom = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      setI(Math.max(0, Math.min(stops.length - 1, Math.round(((x - r.left) / r.width) * (stops.length - 1)))));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-[300px] px-4", className)} {...props}>
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setFrom(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) setFrom(e.clientX);
          }}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary"
            animate={{ width: `${(i / (stops.length - 1)) * 100}%` }}
            transition={spring}
          />
          {stops.map((s, k) => (
            <span
              key={s}
              className={cn("absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full", k <= i ? "bg-primary" : "bg-border")}
              style={{ left: `${(k / (stops.length - 1)) * 100}%` }}
            />
          ))}
          <motion.button
            type="button"
            role="slider"
            aria-valuemin={0}
            aria-valuemax={stops.length - 1}
            aria-valuenow={i}
            aria-valuetext={stops[i]}
            aria-label={label}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                setI(Math.min(stops.length - 1, i + 1));
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                setI(Math.max(0, i - 1));
              }
            }}
            className={cn(
              "absolute top-1/2 -ml-[11px] -mt-[11px] h-[22px] w-[22px] rounded-full border-2 border-primary bg-card shadow-sm after:absolute after:-inset-3 after:content-['']",
              FOCUS_RING
            )}
            animate={{ left: `${(i / (stops.length - 1)) * 100}%` }}
            transition={spring}
          />
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
          {stops.map((s, k) => (
            <button
              key={s}
              type="button"
              tabIndex={-1}
              onClick={() => setI(k)}
              className={cn("min-h-11", k === i && "font-semibold text-foreground")}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
TickSliderSelect.displayName = "TickSliderSelect";

export { TickSliderSelect };
