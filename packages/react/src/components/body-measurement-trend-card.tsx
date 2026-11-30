"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface BodyMeasurementTrendCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Metric, e.g. "Body weight". */
  metric?: string;
  /** Current value, e.g. "78.4 kg". */
  current?: string;
  /** Change over the period, e.g. "-1.2 kg". */
  change?: string;
  /** Whether the change is the goal direction. */
  onTrack?: boolean;
  /** Recent values, oldest first. */
  values?: number[];
}

/** Body measurement trend card: current value, change and a sparkline of recent readings. */
export const BodyMeasurementTrendCard = React.forwardRef<HTMLDivElement, BodyMeasurementTrendCardProps>(function BodyMeasurementTrendCard(
  { className, metric, current, change, onTrack = true, values = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">{metric}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <p className="text-xl font-bold tabular-nums text-foreground">{current}</p>
        {change && <p className={cn("text-xs font-medium tabular-nums", onTrack ? "text-success" : "text-warning")}>{change}</p>}
      </div>
      {values.length > 1 && (
        <div role="img" aria-label={`${metric ?? "Measurement"} trend`} className="mt-2">
          <Sparkline data={values.map((value) => ({ value }))} height={36} />
        </div>
      )}
    </div>
  );
});
