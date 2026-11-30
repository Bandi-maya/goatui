"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FluidRateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  petName?: string;
  fluid?: string;
  rateMlPerHour?: number;
  infusedMl?: number;
  totalMl?: number;
  lineStatus?: "running" | "paused" | "done";
}

const STATUS_META = {
  running: { label: "Running", tone: "text-primary" },
  paused: { label: "Paused", tone: "text-warning" },
  done: { label: "Done", tone: "text-success" },
} as const;

/** Fluid rate row: IV fluid therapy rate with infused volume progress. */
export const FluidRateRow = React.forwardRef<HTMLDivElement, FluidRateRowProps>(function FluidRateRow(
  {
    className,
    petName = "Miso",
    fluid = "Lactated Ringer's",
    rateMlPerHour = 24,
    infusedMl = 180,
    totalMl = 300,
    lineStatus = "running",
    ...props
  },
  ref
) {
  const pct = totalMl > 0 ? Math.min(100, Math.round((infusedMl / totalMl) * 100)) : 0;
  const meta = STATUS_META[lineStatus];
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">
          {petName} <span className="font-normal text-muted-foreground">· {fluid}</span>
        </p>
        <p className={cn("shrink-0 text-xs font-medium", meta.tone)}>{meta.label}</p>
      </div>
      <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
        <span className="font-semibold text-foreground">{rateMlPerHour} ml/hr</span> · {infusedMl} of {totalMl} ml infused
      </p>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={infusedMl}
        aria-valuemin={0}
        aria-valuemax={totalMl}
        aria-label={`${petName} fluids: ${infusedMl} of ${totalMl} ml`}
      >
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", lineStatus === "done" ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
