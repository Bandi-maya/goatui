"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface SpringRangeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Formats the value in the output and drag bubble. */
  formatValue?: (value: number) => string;
  /** Show min/mid/max under the rail. */
  showScale?: boolean;
  "aria-label": string;
}

/** Single-value range slider: the fill and thumb chase the pointer with spring physics and a bubble pops while dragging. */
const SpringRange = React.forwardRef<HTMLDivElement, SpringRangeProps>(
  (
    { label, value, defaultValue, onValueChange, min = 0, max = 100, step = 1, formatValue = (v) => `${Math.round(v)}`, showScale = false, className, "aria-label": ariaLabel, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue ?? min);
    const v = clamp(value ?? inner, min, max);
    const [active, setActive] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 520, damping: 22, mass: 0.7 } as const);
    const pct = ((v - min) / (max - min)) * 100;
    const set = (n: number) => {
      const next = clamp(Math.round((n - min) / step) * step + min, min, max);
      if (next === v) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(min + clamp((x - r.left) / r.width, 0, 1) * (max - min));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-xs", className)} {...props}>
        {(label || true) && (
          <div className="mb-2 flex items-baseline justify-between">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            <output className="ml-auto text-sm tabular-nums text-muted-foreground">{formatValue(v)}</output>
          </div>
        )}
        <div
          ref={track}
          className="relative h-11 touch-none"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setActive(true);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" initial={false} animate={{ width: `${pct}%` }} transition={spring} />
          <motion.span
            className="pointer-events-none absolute -top-1 -translate-x-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-background"
            initial={false}
            animate={{ left: `${pct}%`, opacity: active ? 1 : 0, y: active ? 0 : 8, scale: active ? 1 : 0.7 }}
            transition={spring}
            aria-hidden="true"
          >
            {formatValue(v)}
          </motion.span>
          <motion.button
            type="button"
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={v}
            aria-valuetext={formatValue(v)}
            className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            initial={false}
            animate={{ left: `${pct}%`, scale: active ? 1.18 : 1 }}
            transition={spring}
            onKeyDown={(e) => {
              const big = step * 5;
              const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
              if (!(e.key in map)) return;
              e.preventDefault();
              set(map[e.key]);
            }}
          />
        </div>
        {showScale && (
          <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground" aria-hidden="true">
            <span>{formatValue(min)}</span>
            <span>{formatValue((min + max) / 2)}</span>
            <span>{formatValue(max)}</span>
          </div>
        )}
      </div>
    );
  }
);
SpringRange.displayName = "SpringRange";

export { SpringRange };
