"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface RangeSliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  min?: number;
  max?: number;
  step?: number;
  /** [low, high]. */
  value?: readonly [number, number];
  defaultValue?: readonly [number, number];
  onValueChange?: (value: [number, number]) => void;
  /** Format the numbers shown above the track, e.g. as currency. */
  format?: (n: number) => string;
  /** Names for the two thumbs. */
  labels?: readonly [string, string];
  disabled?: boolean;
}

/** Two thumbs on one track. Built on native range inputs so keyboard and screen readers work. The thumbs cannot cross. */
const RangeSlider = React.forwardRef<HTMLDivElement, RangeSliderProps>(
  ({ min = 0, max = 100, step = 1, value, defaultValue, onValueChange, format = String, labels = ["Minimum", "Maximum"], disabled, className, ...props }, ref) => {
    const [[lo, hi], set] = useControllable<readonly [number, number]>(value, defaultValue ?? [min, max], onValueChange as (v: readonly [number, number]) => void);
    const pct = (n: number) => ((n - min) / (max - min)) * 100;
    const thumb =
      "pointer-events-none absolute inset-x-0 top-0 h-6 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background focus-visible:outline-none focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-ring";
    return (
      <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        <div className="mb-2 flex justify-between text-sm font-medium tabular-nums text-foreground">
          <span>{format(lo)}</span>
          <span>{format(hi)}</span>
        </div>
        <div className="relative h-6">
          <div aria-hidden className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted" />
          <div aria-hidden className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-primary" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
          <input type="range" aria-label={labels[0]} min={min} max={max} step={step} value={lo} disabled={disabled} onChange={(e) => set([Math.min(Number(e.target.value), hi), hi])} className={thumb} />
          <input type="range" aria-label={labels[1]} min={min} max={max} step={step} value={hi} disabled={disabled} onChange={(e) => set([lo, Math.max(Number(e.target.value), lo)])} className={thumb} />
        </div>
      </div>
    );
  }
);
RangeSlider.displayName = "RangeSlider";
export { RangeSlider };
