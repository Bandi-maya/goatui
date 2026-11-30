"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface HistogramRangeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string;
  /** Bar heights behind the rail; bin count is bars.length. */
  bars: readonly number[];
  lowValue?: number;
  highValue?: number;
  defaultLowValue?: number;
  defaultHighValue?: number;
  onRangeChange?: (low: number, high: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Smallest allowed distance between the thumbs. */
  minGap?: number;
  formatValue?: (value: number) => string;
  "aria-label": string;
}

/** Dual-thumb range over a histogram: bars inside the window light up, thumbs spring to the pointer. */
const HistogramRange = React.forwardRef<HTMLDivElement, HistogramRangeProps>(
  (
    { label, bars, lowValue, highValue, defaultLowValue, defaultHighValue, onRangeChange, min = 0, max = 500, step = 10, minGap, formatValue = (v) => `${Math.round(v)}`, className, "aria-label": ariaLabel, ...props },
    ref
  ) => {
    const gap = minGap ?? step * 2;
    const [innerLo, setInnerLo] = React.useState(defaultLowValue ?? min);
    const [innerHi, setInnerHi] = React.useState(defaultHighValue ?? max);
    const lo = clamp(lowValue ?? innerLo, min, max - gap);
    const hi = clamp(highValue ?? innerHi, lo + gap, max);
    const which = React.useRef<"lo" | "hi">("lo");
    const [active, setActive] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 520, damping: 22, mass: 0.7 } as const);
    const pct = (v: number) => ((v - min) / (max - min)) * 100;
    const commit = (nLo: number, nHi: number) => {
      if (lowValue === undefined) setInnerLo(nLo);
      if (highValue === undefined) setInnerHi(nHi);
      if (nLo !== lo || nHi !== hi) onRangeChange?.(nLo, nHi);
    };
    const fromX = (x: number, start: boolean) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      const val = clamp(Math.round((min + clamp((x - r.left) / r.width, 0, 1) * (max - min) - min) / step) * step + min, min, max);
      if (start) which.current = Math.abs(val - lo) <= Math.abs(val - hi) ? (val > hi ? "hi" : "lo") : "hi";
      if (which.current === "lo") commit(clamp(val, min, hi - gap), hi);
      else commit(lo, clamp(val, lo + gap, max));
    };
    const keyStep = (e: React.KeyboardEvent, cur: number, lo2: number, hi2: number, w: "lo" | "hi") => {
      const big = step * 5;
      const map: Record<string, number> = { ArrowRight: cur + step, ArrowUp: cur + step, ArrowLeft: cur - step, ArrowDown: cur - step, PageUp: cur + big, PageDown: cur - big, Home: lo2, End: hi2 };
      if (!(e.key in map)) return;
      e.preventDefault();
      const n = clamp(map[e.key], lo2, hi2);
      if (w === "lo") commit(n, hi);
      else commit(lo, n);
    };
    const inside = (i: number) => {
      const c = ((i + 0.5) / bars.length) * (max - min) + min;
      return c >= lo && c <= hi;
    };
    const maxBar = Math.max(1, ...bars);
    return (
      <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        {label && (
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-sm font-medium text-foreground">{label}</span>
            <output className="text-sm tabular-nums text-muted-foreground">
              {formatValue(lo)} <span className="opacity-60">to</span> {formatValue(hi)}
            </output>
          </div>
        )}
        <div className="flex h-14 items-end gap-[2px]" aria-hidden="true">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className={cn("flex-1 rounded-sm", inside(i) ? "bg-primary" : "bg-border")}
              initial={false}
              animate={{ scaleY: inside(i) ? 1 : 0.86, opacity: inside(i) ? 1 : 0.38 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 26, mass: 0.9 }}
              style={{ height: `${(h / maxBar) * 100}%`, transformOrigin: "bottom" }}
            />
          ))}
        </div>
        <div
          ref={track}
          className="relative h-11 touch-none"
          role="group"
          aria-label={ariaLabel}
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setActive(true);
            fromX(e.clientX, true);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX, false);
          }}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary" initial={false} animate={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }} transition={spring} />
          {(["lo", "hi"] as const).map((k) => {
            const val = k === "lo" ? lo : hi;
            return (
              <motion.button
                key={k}
                type="button"
                role="slider"
                aria-label={k === "lo" ? `${ariaLabel} minimum` : `${ariaLabel} maximum`}
                aria-valuemin={k === "lo" ? min : lo + gap}
                aria-valuemax={k === "lo" ? hi - gap : max}
                aria-valuenow={val}
                aria-valuetext={formatValue(val)}
                className="absolute top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full border-2 border-primary bg-background shadow-sm after:absolute after:-inset-3 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                initial={false}
                animate={{ left: `${pct(val)}%`, scale: active && which.current === k ? 1.18 : 1 }}
                transition={spring}
                onFocus={() => (which.current = k)}
                onKeyDown={(e) => (k === "lo" ? keyStep(e, lo, min, hi - gap, "lo") : keyStep(e, hi, lo + gap, max, "hi"))}
              />
            );
          })}
        </div>
      </div>
    );
  }
);
HistogramRange.displayName = "HistogramRange";

export { HistogramRange };
