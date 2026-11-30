"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface VerticalEqProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Band labels, e.g. ["60", "250", "1k", "4k", "12k"]. */
  bands: readonly string[];
  values?: readonly number[];
  defaultValues?: readonly number[];
  onValuesChange?: (values: number[]) => void;
  min?: number;
  max?: number;
  "aria-label"?: string;
}

/** A row of vertical faders, one per band. */
const VerticalEq = React.forwardRef<HTMLDivElement, VerticalEqProps>(
  ({ bands, values, defaultValues, onValuesChange, min = 0, max = 100, className, "aria-label": ariaLabel = "Equalizer", ...props }, ref) => {
    const [inner, setInner] = React.useState<number[]>(() => defaultValues ? [...defaultValues] : bands.map(() => 50));
    const vals = values ? [...values] : inner;
    const [drag, setDrag] = React.useState<number | null>(null);
    const refs = React.useRef<(HTMLDivElement | null)[]>([]);
    const setBand = (i: number, n: number) => {
      const next = vals.map((x, j) => (j === i ? clamp(Math.round(n), min, max) : x));
      if (values === undefined) setInner(next);
      onValuesChange?.(next);
    };
    const setFrom = (i: number, e: { clientY: number }) => {
      const r = refs.current[i]?.getBoundingClientRect();
      if (!r) return;
      setBand(i, min + clamp(1 - (e.clientY - r.top) / r.height, 0, 1) * (max - min));
    };
    return (
      <div ref={ref} role="group" aria-label={ariaLabel} className={cn("flex w-fit items-end gap-4 rounded-xl border border-border bg-card p-4", className)} {...props}>
        {bands.map((b, i) => {
          const v = clamp(vals[i] ?? min, min, max);
          const pct = ((v - min) / (max - min)) * 100;
          return (
            <div key={b} className="flex flex-col items-center gap-1.5">
              <span className="text-xs tabular-nums text-muted-foreground">{v}</span>
              <div
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="relative flex h-32 w-8 cursor-pointer touch-none justify-center"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDrag(i);
                  setFrom(i, e);
                }}
                onPointerMove={(e) => drag === i && setFrom(i, e)}
                onPointerUp={() => setDrag(null)}
                onPointerCancel={() => setDrag(null)}
              >
                <div className="relative h-full w-1.5 rounded-full bg-border">
                  <div className="absolute inset-x-0 bottom-0 rounded-full bg-primary" style={{ height: `${pct}%` }} />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 translate-y-1/2" style={{ bottom: `${pct}%` }}>
                  <button
                    type="button"
                    role="slider"
                    aria-orientation="vertical"
                    aria-label={`${b} band`}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={v}
                    className={cn("block h-5 w-5 rounded-full border-2 border-primary bg-card shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", drag === i && "ring-2 ring-ring")}
                    onKeyDown={(e) => {
                      const big = (max - min) / 10;
                      const map: Record<string, number> = { ArrowUp: v + 1, ArrowRight: v + 1, ArrowDown: v - 1, ArrowLeft: v - 1, PageUp: v + big, PageDown: v - big, Home: min, End: max };
                      if (!(e.key in map)) return;
                      e.preventDefault();
                      setBand(i, map[e.key]);
                    }}
                  />
                </div>
              </div>
              <span className="text-[11px] font-medium text-muted-foreground">{b}</span>
            </div>
          );
        })}
      </div>
    );
  }
);
VerticalEq.displayName = "VerticalEq";

export { VerticalEq };
