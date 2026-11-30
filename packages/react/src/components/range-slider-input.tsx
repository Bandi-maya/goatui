"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeSliderInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: [number, number];
  defaultValue?: [number, number];
  onChange?: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: { value: number; label: string }[];
  format?: (v: number) => string;
  label?: string;
}

const RangeSliderInput = React.forwardRef<HTMLDivElement, RangeSliderInputProps>(
  (
    {
      className,
      value,
      defaultValue = [20, 80],
      onChange,
      min = 0,
      max = 100,
      step = 1,
      marks,
      format = (v) => String(v),
      label = "Range",
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<[number, number]>(defaultValue);
    const current = value ?? inner;
    const [lo, hi] = current;
    const span = max - min || 1;
    const pct = (v: number) => ((v - min) / span) * 100;

    const set = (next: [number, number]) => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };
    const setLo = (v: number) => set([Math.min(v, hi), hi]);
    const setHi = (v: number) => set([lo, Math.max(v, lo)]);

    const markList = marks ?? [min, min + span / 4, min + span / 2, min + (3 * span) / 4, max].map((v) => ({ value: Math.round(v), label: format(Math.round(v)) }));

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-bold tracking-tight text-foreground">{label}</span>
          <span className="text-xs font-semibold tabular-nums text-primary" aria-live="polite">
            {format(lo)} - {format(hi)}
          </span>
        </div>
        <div className="relative mt-4 h-5">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-muted" />
          <div
            className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-primary"
            style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }}
          />
          <input
            type="range"
            aria-label={`${label} minimum`}
            min={min}
            max={max}
            step={step}
            value={lo}
            onChange={(e) => setLo(Number(e.target.value))}
            className="goat-range-thumb pointer-events-none absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-card"
          />
          <input
            type="range"
            aria-label={`${label} maximum`}
            min={min}
            max={max}
            step={step}
            value={hi}
            onChange={(e) => setHi(Number(e.target.value))}
            className="goat-range-thumb pointer-events-none absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-card [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-card"
          />
        </div>
        <div className="relative mt-2 h-4" aria-hidden="true">
          {markList.map((m) => (
            <span
              key={m.value}
              className="absolute -translate-x-1/2 text-center text-[10px] tabular-nums text-muted-foreground"
              style={{ left: `${pct(m.value)}%` }}
            >
              {m.label}
            </span>
          ))}
        </div>
      </div>
    );
  }
);
RangeSliderInput.displayName = "RangeSliderInput";

export { RangeSliderInput };
