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

export interface DualRangeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: readonly [number, number];
  defaultValue?: readonly [number, number];
  onValueChange?: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  formatValue?: (value: number) => string;
  "aria-label": string;
}

/** Two thumbs on one track for picking a low and high bound; the nearer thumb grabs the pointer. */
const DualRange = React.forwardRef<HTMLDivElement, DualRangeProps>(
  ({ value, defaultValue = [25, 75], onValueChange, min = 0, max = 100, step = 1, label, formatValue = (v) => String(v), className, "aria-label": ariaLabel, ...props }, ref) => {
    const [inner, setInner] = React.useState<[number, number]>([defaultValue[0], defaultValue[1]]);
    const [lo, hi] = value ? [value[0], value[1]] : inner;
    const [which, setWhich] = React.useState<"lo" | "hi" | null>(null);
    const track = React.useRef<HTMLDivElement>(null);
    const setPair = (nl: number, nh: number) => {
      const pair: [number, number] = [clamp(nl, min, max), clamp(nh, min, max)];
      if (value === undefined) setInner(pair);
      if (pair[0] !== lo || pair[1] !== hi) onValueChange?.(pair);
    };
    const snap = (n: number) => clamp(Math.round((n - min) / step) * step + min, min, max);
    const fromEvent = (e: { clientX: number }) => {
      const r = track.current?.getBoundingClientRect();
      return r ? snap(min + clamp((e.clientX - r.left) / r.width, 0, 1) * (max - min)) : min;
    };
    const move = (e: React.PointerEvent, w: "lo" | "hi") => {
      const v = fromEvent(e);
      if (w === "lo") setPair(Math.min(v, hi - step), hi);
      else setPair(lo, Math.max(v, lo + step));
    };
    const pct = (n: number) => ((n - min) / (max - min)) * 100;
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        {label && (
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
            <span className="text-sm font-semibold tabular-nums text-foreground">
              {formatValue(lo)} to {formatValue(hi)}
            </span>
          </div>
        )}
        <div
          ref={track}
          className="relative flex h-11 cursor-pointer touch-none items-center"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const v = fromEvent(e);
            const w = Math.abs(v - lo) <= Math.abs(v - hi) ? "lo" : "hi";
            setWhich(w);
            move(e, w);
          }}
          onPointerMove={(e) => which && move(e, which)}
          onPointerUp={() => setWhich(null)}
          onPointerCancel={() => setWhich(null)}
        >
          <div className="relative h-1.5 w-full rounded-full bg-border">
            <div className="absolute inset-y-0 rounded-full bg-primary" style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }} />
          </div>
          {(["lo", "hi"] as const).map((w) => {
            const v = w === "lo" ? lo : hi;
            return (
              <div key={w} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pct(v)}%` }}>
                <button
                  type="button"
                  role="slider"
                  aria-label={`${ariaLabel} ${w === "lo" ? "minimum" : "maximum"}`}
                  aria-valuemin={min}
                  aria-valuemax={max}
                  aria-valuenow={v}
                  aria-valuetext={formatValue(v)}
                  className={cn("block h-5 w-5 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", which === w && "ring-2 ring-ring")}
                  onKeyDown={(e) => {
                    const n = keyStep(e, v, min, max, step);
                    if (n === null) return;
                    if (w === "lo") setPair(Math.min(n, hi - step), hi);
                    else setPair(lo, Math.max(n, lo + step));
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground" aria-hidden="true">
          <span>{formatValue(min)}</span>
          <span>{formatValue(max)}</span>
        </div>
      </div>
    );
  }
);
DualRange.displayName = "DualRange";

export { DualRange };
