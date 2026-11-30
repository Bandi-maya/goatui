"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useCountUp, type LoaderBaseProps } from "../lib/loader-utils";

export interface CompareRange {
  key: string;
  label: string;
  /** Current period value. */
  now: number;
  /** Previous period value. */
  then: number;
}

export interface RangeCompareStatProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Metric name. */
  label: string;
  /** Available ranges. */
  ranges: CompareRange[];
  /** Selected range key. */
  range: string;
  /** Called with the next range key. */
  onRangeChange?: (key: string) => void;
}

/** Stat that compares this period with the last for a selectable range. */
export const RangeCompareStat = React.forwardRef<HTMLDivElement, RangeCompareStatProps>(
  ({ label, ranges, range, onRangeChange, className, ...props }, ref) => {
    const cur = ranges.find((r) => r.key === range) ?? ranges[0];
    const now = useCountUp(cur.now, 0.8);
    const then = useCountUp(cur.then, 0.8);
    const pct = cur.then === 0 ? 0 : Math.round(((cur.now - cur.then) / cur.then) * 1000) / 10;
    const up = pct >= 0;
    const max = Math.max(cur.now, cur.then, 1);
    return (
      <div ref={ref} className={cn("w-72 rounded-2xl border border-border bg-card p-4 text-foreground", className)} {...props}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">{label}</span>
          <div role="radiogroup" aria-label="Range" className="inline-flex gap-0.5 rounded-full bg-muted p-0.5">
            {ranges.map((r) => (
              <button
                key={r.key}
                type="button"
                role="radio"
                aria-checked={r.key === cur.key}
                onClick={() => onRangeChange?.(r.key)}
                className={cn(
                  "appearance-none rounded-full border-0 px-2.5 py-1 text-[11px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  r.key === cur.key ? "bg-primary text-primary-foreground" : "bg-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <strong className="text-3xl font-bold tabular-nums">{now.toLocaleString("en-US")}</strong>
          <span className={cn("text-xs font-semibold tabular-nums", up ? "text-success" : "text-destructive")}>
            {up ? "+" : "\u2212"}
            {Math.abs(pct)}%
          </span>
        </div>
        <div className="mt-3 grid gap-1.5 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-12">This</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full origin-left rounded-full bg-primary transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${cur.now / max})` }} />
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-12">Last</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full origin-left rounded-full bg-muted-foreground/50 transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${cur.then / max})` }} />
            </span>
            <span className="w-14 text-right tabular-nums">{then.toLocaleString("en-US")}</span>
          </div>
        </div>
      </div>
    );
  }
);
RangeCompareStat.displayName = "RangeCompareStat";
