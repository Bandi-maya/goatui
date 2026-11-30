"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface LiquidTankProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  step?: number;
  /** Amount added/removed by the +/- buttons. */
  nudge?: number;
  unit?: string;
  "aria-label": string;
}

/** Vertical tank: drag the water level, use arrow keys, or tap +/-. A wave rides the surface. */
const LiquidTank = React.forwardRef<HTMLDivElement, LiquidTankProps>(
  ({ label, value, defaultValue, onValueChange, max = 2500, step = 100, nudge = 250, unit = "ml", className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? Math.round(max * 0.68));
    const v = clamp(value ?? inner, 0, max);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const set = (n: number) => {
      const next = clamp(Math.round(n / step) * step, 0, max);
      if (next === v) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const fromY = (y: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.height === 0) return;
      set(clamp(1 - (y - r.top) / r.height, 0, 1) * max);
    };
    const pct = (v / max) * 100;
    return (
      <div ref={ref} className={cn("flex w-full max-w-xs items-stretch gap-4", className)} {...props}>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={v}
          aria-valuetext={`${v.toLocaleString("en-US")} ${unit}`}
          className="relative h-48 w-20 touch-none overflow-hidden rounded-xl border border-border bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            fromY(e.clientY);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromY(e.clientY);
          }}
          onKeyDown={(e) => {
            const map: Record<string, number> = { ArrowUp: v + step, ArrowRight: v + step, ArrowDown: v - step, ArrowLeft: v - step, PageUp: v + nudge, PageDown: v - nudge, Home: 0, End: max };
            if (!(e.key in map)) return;
            e.preventDefault();
            set(map[e.key]);
          }}
        >
          <motion.div
            className="absolute inset-x-0 bottom-0 bg-primary"
            initial={false}
            animate={{ height: `${pct}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 14 }}
            aria-hidden="true"
          >
            <svg className="absolute -top-2 left-0 h-3 w-[200%] animate-none" viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 8 Q30 0 60 8 T120 8 T180 8 T240 8 V16 H0Z" className="fill-primary" />
            </svg>
          </motion.div>
          {[0.25, 0.5, 0.75].map((g) => (
            <i key={g} className="absolute inset-x-2 block border-t border-dashed border-foreground/20" style={{ bottom: `${g * 100}%` }} aria-hidden="true" />
          ))}
        </div>
        <div className="flex flex-col justify-center gap-1">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          <output className="text-2xl font-bold tabular-nums text-foreground">{v.toLocaleString("en-US")}</output>
          <span className="text-xs tabular-nums text-muted-foreground">
            of {max.toLocaleString("en-US")} {unit} · {Math.round(pct)}%
          </span>
          <div className="mt-2 flex gap-2">
            <button
              type="button"
              aria-label="Decrease"
              onClick={() => set(v - nudge)}
              className="inline-flex size-11 items-center justify-center rounded-md border border-border text-lg text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              −
            </button>
            <button
              type="button"
              aria-label="Increase"
              onClick={() => set(v + nudge)}
              className="inline-flex size-11 items-center justify-center rounded-md border border-border text-lg text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              +
            </button>
          </div>
        </div>
      </div>
    );
  }
);
LiquidTank.displayName = "LiquidTank";

export { LiquidTank };
