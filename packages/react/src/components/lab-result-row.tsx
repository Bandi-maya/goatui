"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LabResultRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** Test name, e.g. "HbA1c". */
  test: string;
  value: number;
  unit?: string;
  /** Reference range. */
  rangeLow: number;
  rangeHigh: number;
  /** Date line, e.g. "Nov 20". */
  date?: string;
}

/** Lab result row: value against its reference range on a gradient-free bar. */
const LabResultRow = React.forwardRef<HTMLElement, LabResultRowProps>(
  ({ className, "aria-label": ariaLabel, test, value, unit, rangeLow, rangeHigh, date, ...props }, ref) => {
    const inRange = value >= rangeLow && value <= rangeHigh;
    // Bar spans 20% beyond the range on both sides so the marker has context.
    const span = rangeHigh - rangeLow || 1;
    const lo = rangeLow - span * 0.25;
    const hi = rangeHigh + span * 0.25;
    const pos = Math.max(0, Math.min(100, ((value - lo) / (hi - lo)) * 100));
    const bandL = ((rangeLow - lo) / (hi - lo)) * 100;
    const bandW = (span / (hi - lo)) * 100;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{test}</p>
            {date && <p className="text-xs tabular-nums text-muted-foreground">{date}</p>}
            <p className={cn("text-sm font-semibold tabular-nums", inRange ? "text-foreground" : "text-warning")}>
              {value}
              {unit && <span className="ml-0.5 text-xs font-normal text-muted-foreground">{unit}</span>}
            </p>
            {!inRange && (
              <span className="rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
                {value < rangeLow ? "Low" : "High"}
              </span>
            )}
          </div>
          <div
            role="img"
            aria-label={`${value}${unit ? ` ${unit}` : ""}, reference range ${rangeLow} to ${rangeHigh}${unit ? ` ${unit}` : ""}, ${inRange ? "in range" : value < rangeLow ? "below range" : "above range"}`}
            className="relative mt-3 h-2 rounded-full bg-muted"
          >
            <div className="absolute inset-y-0 rounded-full bg-success/25" style={{ left: `${bandL}%`, width: `${bandW}%` }} aria-hidden />
            <div
              aria-hidden
              className={cn("absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background", inRange ? "bg-success" : "bg-warning")}
              style={{ left: `${pos}%` }}
            />
          </div>
          <p className="mt-1.5 flex justify-between text-[10px] tabular-nums text-muted-foreground">
            <span>{rangeLow}{unit ? ` ${unit}` : ""}</span>
            <span>{rangeHigh}{unit ? ` ${unit}` : ""}</span>
          </p>
        </div>
      </section>
    );
  }
);
LabResultRow.displayName = "LabResultRow";

export { LabResultRow };
