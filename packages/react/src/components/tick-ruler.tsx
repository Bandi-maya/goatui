"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface TickRulerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** Value distance between adjacent ticks. */
  step?: number;
  /** Every Nth tick is tall and labelled. */
  majorEvery?: number;
  /** Pixels per step. */
  pxPerStep?: number;
  unit?: string;
  formatValue?: (value: number) => string;
  "aria-label": string;
}

/** Drag the scale under a fixed needle; momentum lands on the nearest tick. */
const TickRuler = React.forwardRef<HTMLDivElement, TickRulerProps>(
  (
    { label, value, defaultValue, onValueChange, min = 40, max = 120, step = 0.5, majorEvery = 20, pxPerStep = 7, unit = "kg", formatValue = (v) => v.toFixed(1), className, "aria-label": ariaLabel, ...props },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue ?? min);
    const v = clamp(value ?? inner, min, max);
    const span = max - min;
    const x = useMotionValue(-((v - min) / step) * pxPerStep);
    const dragging = React.useRef(false);
    const commit = (nv: number) => {
      const next = clamp(Math.round((nv - min) / step) * step + min, min, max);
      if (next === v) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    useMotionValueEvent(x, "change", (l) => {
      commit(min + (-l / pxPerStep) * step);
    });
    const goto = (nv: number) => {
      const target = -((clamp(nv, min, max) - min) / step) * pxPerStep;
      if (reduce) x.set(target);
      else animate(x, target, { type: "spring", stiffness: 420, damping: 32, mass: 0.8 });
    };
    const count = Math.round(span / step) + 1;
    return (
      <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        {(label || true) && (
          <div className="mb-2 flex items-baseline justify-between">
            {label && <span className="text-sm font-medium text-foreground">{label}</span>}
            <output className="ml-auto text-sm tabular-nums text-muted-foreground">
              {formatValue(v)}
              <small className="ml-0.5 text-xs">{unit}</small>
            </output>
          </div>
        )}
        <div
          className="relative h-16 touch-none overflow-hidden rounded-md border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={v}
          aria-valuetext={`${formatValue(v)} ${unit}`}
          onKeyDown={(e) => {
            const big = step * 10;
            const map: Record<string, number> = { ArrowRight: v + step, ArrowUp: v + step, ArrowLeft: v - step, ArrowDown: v - step, PageUp: v + big, PageDown: v - big, Home: min, End: max };
            if (!(e.key in map)) return;
            e.preventDefault();
            goto(map[e.key]);
          }}
        >
          <motion.div
            className="absolute left-1/2 top-0 h-full cursor-grab active:cursor-grabbing"
            style={{ x, width: (span / step) * pxPerStep }}
            drag="x"
            dragConstraints={{ left: -(span / step) * pxPerStep, right: 0 }}
            dragElastic={0.06}
            dragMomentum={!reduce}
            dragTransition={{ power: 0.28, timeConstant: 160, modifyTarget: (t: number) => Math.round(t / pxPerStep) * pxPerStep }}
            onDragStart={() => (dragging.current = true)}
            onDragEnd={() => {
              dragging.current = false;
              if (reduce) x.set(Math.round(x.get() / pxPerStep) * pxPerStep);
            }}
            aria-hidden="true"
          >
            {Array.from({ length: count }, (_, i) => {
              const val = min + i * step;
              const major = i % majorEvery === 0;
              const mid = i % 2 === 0;
              return (
                <i key={i} className={cn("absolute bottom-0 w-px bg-muted-foreground/50", major ? "h-7 bg-muted-foreground" : mid ? "h-4" : "h-2.5")} style={{ left: i * pxPerStep }}>
                  {major && <b className="absolute -left-3 bottom-7 w-6 text-center text-[10px] font-semibold tabular-nums text-muted-foreground">{Math.round(val)}</b>}
                </i>
              );
            })}
          </motion.div>
          <span className="pointer-events-none absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-primary" aria-hidden="true" />
        </div>
      </div>
    );
  }
);
TickRuler.displayName = "TickRuler";

export { TickRuler };
