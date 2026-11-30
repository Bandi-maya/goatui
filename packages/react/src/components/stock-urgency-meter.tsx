"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Shopper-facing scarcity meter: how much stock is left and how fast it moves. */
export interface StockUrgencyMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  left?: number;
  total?: number;
  soldToday?: number;
}

export const StockUrgencyMeter = React.forwardRef<HTMLDivElement, StockUrgencyMeterProps>(
  function StockUrgencyMeter(
    { className, left = 3, total = 40, soldToday = 26, ...props },
    ref
  ) {
    const pct = Math.max(0, Math.min(100, Math.round((left / total) * 100)));
    const tone =
      left <= 3
        ? { bar: "bg-destructive", text: "text-destructive", label: `Only ${left} left` }
        : left <= 8
          ? { bar: "bg-warning", text: "text-warning", label: "Selling fast" }
          : { bar: "bg-success", text: "text-success", label: "In stock" };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <p className={cn("text-sm font-medium", tone.text)}>{tone.label}</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {soldToday.toLocaleString("en-IN")} sold today
          </p>
        </div>
        <div
          role="meter"
          aria-valuenow={left}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label="Stock remaining"
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
        >
          <div className={cn("h-full rounded-full transition-all", tone.bar)} style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted-foreground tabular-nums">
          {left} of {total.toLocaleString("en-IN")} pieces remaining in this batch
        </p>
      </div>
    );
  }
);

export default StockUrgencyMeter;
