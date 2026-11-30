"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeFilterHistogramProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onApply"> {
  label?: string;
  currency?: string;
  buckets?: number[];
  min?: number;
  max?: number;
  onApply?: (range: { min: number; max: number }) => void;
}

const DEFAULT_BUCKETS = [4, 9, 14, 22, 31, 26, 18, 12, 7, 3];

const RangeFilterHistogram = React.forwardRef<HTMLDivElement, RangeFilterHistogramProps>(
  (
    {
      className,
      label = "Price",
      currency = "Rs ",
      buckets = DEFAULT_BUCKETS,
      min = 0,
      max = 10000,
      onApply,
      ...props
    },
    ref
  ) => {
    const [lo, setLo] = React.useState(String(min));
    const [hi, setHi] = React.useState(String(max));
    const loN = Number(lo);
    const hiN = Number(hi);
    const valid =
      Number.isFinite(loN) && Number.isFinite(hiN) && loN >= min && hiN <= max && loN <= hiN;
    const peak = Math.max(1, ...buckets);
    const inRange = (i: number) => {
      if (!valid) return false;
      const start = min + (i / buckets.length) * (max - min);
      const end = min + ((i + 1) / buckets.length) * (max - min);
      return end > loN && start < hiN;
    };
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="font-serif text-lg text-foreground">{label}</h3>
        <div className="mt-3 flex h-16 items-end gap-0.5" aria-hidden>
          {buckets.map((b, i) => (
            <span
              key={i}
              className={cn(
                "flex-1 rounded-t-sm transition-colors",
                inRange(i) ? "bg-primary" : "bg-border"
              )}
              style={{ height: `${Math.max(8, (b / peak) * 100)}%` }}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
          <span>
            {currency}
            {min.toLocaleString("en-IN")}
          </span>
          <span>
            {currency}
            {max.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <label className="min-w-0 flex-1">
            <span className="block text-[11px] font-medium text-muted-foreground">Min</span>
            <input
              inputMode="numeric"
              aria-label={`Minimum ${label.toLowerCase()}`}
              value={lo}
              onChange={(e) => setLo(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums text-foreground"
            />
          </label>
          <span className="pb-2 text-muted-foreground" aria-hidden>
            -
          </span>
          <label className="min-w-0 flex-1">
            <span className="block text-[11px] font-medium text-muted-foreground">Max</span>
            <input
              inputMode="numeric"
              aria-label={`Maximum ${label.toLowerCase()}`}
              value={hi}
              onChange={(e) => setHi(e.target.value)}
              className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums text-foreground"
            />
          </label>
          <button
            type="button"
            disabled={!valid}
            onClick={() => onApply?.({ min: loN, max: hiN })}
            className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
          >
            Apply
          </button>
        </div>
        {!valid ? (
          <p role="alert" className="mt-1.5 text-[11px] text-destructive">
            Enter a range inside {currency}
            {min.toLocaleString("en-IN")} to {currency}
            {max.toLocaleString("en-IN")}.
          </p>
        ) : null}
      </div>
    );
  }
);
RangeFilterHistogram.displayName = "RangeFilterHistogram";

export { RangeFilterHistogram };
