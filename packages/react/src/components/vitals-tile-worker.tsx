"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline, TrendBadge } from "../lib/stat-shared";

export interface VitalsTilePropsWorker extends React.HTMLAttributes<HTMLDivElement> {
  /** e.g. "Heart rate". */
  label?: string;
  /** e.g. "72". */
  value?: string;
  unit?: string;
  /** Preformatted normal range, e.g. "60-100 bpm". */
  normalRange?: string;
  /** Percent change vs previous reading; positive = up. */
  trendPercent?: number;
  /** Preformatted reading time, e.g. "2 h ago". */
  measuredAt?: string;
  /** Sparkline points, oldest to newest. */
  spark?: { value: number }[];
  status?: "normal" | "attention" | "critical";
}

const STATUS: Record<string, string> = {
  normal: "text-success",
  attention: "text-warning",
  critical: "text-destructive",
};

/** Vitals tile: one vital sign with value, normal range, trend and an optional sparkline. */
export const VitalsTileWorker = React.forwardRef<HTMLDivElement, VitalsTilePropsWorker>(function VitalsTileWorker(
  { className, label, value, unit, normalRange, trendPercent, measuredAt, spark, status = "normal", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-3xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <span aria-label={`status: ${status}`} className={cn("size-2 rounded-full bg-current", STATUS[status])} />
      </div>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">
        {value}
        {unit && <span className="ms-1 text-sm font-medium text-muted-foreground">{unit}</span>}
      </p>
      <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
        {normalRange && <span className="tabular-nums">Normal {normalRange}</span>}
        {trendPercent != null && (
          <TrendBadge
            trend={`${trendPercent > 0 ? "+" : ""}${trendPercent}%`}
            trendType={trendPercent > 0 ? "positive" : trendPercent < 0 ? "negative" : "neutral"}
          />
        )}
      </div>
      {spark && spark.length > 1 && (
        <div role="img" aria-label={`${label} trend`} className="mt-2">
          <Sparkline data={spark} type="line" height={32} className="text-primary" />
        </div>
      )}
      {measuredAt && <p className="mt-2 text-[10px] text-muted-foreground">Measured {measuredAt}</p>}
    </div>
  );
});
