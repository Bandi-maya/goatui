"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowUpIcon } from "../lib/icons";

/** Last drive's energy use against the rated figure. */
export interface DriveEfficiencyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  driveLabel?: string;
  actualKwhPer100?: number;
  ratedKwhPer100?: number;
}

export const DriveEfficiencyRow = React.forwardRef<HTMLDivElement, DriveEfficiencyRowProps>(
  function DriveEfficiencyRow(
    {
      className,
      driveLabel = "Yesterday's office round trip, 38 km",
      actualKwhPer100 = 13.8,
      ratedKwhPer100 = 14.5,
      ...props
    },
    ref
  ) {
    const better = actualKwhPer100 <= ratedKwhPer100;
    const deltaPct = Math.abs(
      Math.round(((actualKwhPer100 - ratedKwhPer100) / ratedKwhPer100) * 100)
    );

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="truncate text-sm font-medium text-foreground">{driveLabel}</p>
        <div className="mt-2 flex items-end gap-3">
          <p className="text-2xl font-bold tabular-nums text-foreground">
            {actualKwhPer100.toFixed(1)}
            <span className="ml-1 text-xs font-normal text-muted-foreground">kWh/100 km</span>
          </p>
          <span
            className={cn(
              "mb-0.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              better ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {better ? (
              <ArrowDownIcon className="h-3 w-3" />
            ) : (
              <ArrowUpIcon className="h-3 w-3" />
            )}
            {deltaPct}% vs rated {ratedKwhPer100.toFixed(1)}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {better
            ? "Better than the rated figure. Gentle acceleration pays."
            : "Above the rated figure. Try a softer right foot."}
        </p>
      </div>
    );
  }
);

export default DriveEfficiencyRow;
