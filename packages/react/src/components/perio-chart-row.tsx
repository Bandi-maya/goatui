"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PerioChartRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tooth?: number;
  depths?: number[];
  bleeding?: boolean;
  note?: string;
}

/** Perio chart row: pocket depths around one tooth with bleeding flag. */
export const PerioChartRow = React.forwardRef<HTMLDivElement, PerioChartRowProps>(function PerioChartRow(
  { className, tooth = 36, depths = [2, 3, 5, 4, 3, 2], bleeding = true, note = "5 mm pocket, distal; review at next hygiene visit", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-bold tabular-nums text-foreground">
        {tooth}
      </span>
      <div className="flex shrink-0 gap-0.5" role="img" aria-label={`Pocket depths for tooth ${tooth}: ${depths.join(", ")} mm`}>
        {depths.map((d, i) => (
          <span
            key={i}
            className={cn(
              "flex w-5 items-end justify-center rounded-sm text-[9px] font-semibold tabular-nums",
              d >= 5 ? "bg-destructive/15 text-destructive" : d >= 4 ? "bg-warning/15 text-warning" : "bg-success/10 text-success"
            )}
            style={{ height: `${10 + d * 3}px` }}
          >
            {d}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p className="break-words text-xs text-muted-foreground">
          {bleeding && <span className="font-medium text-destructive">Bleeding on probing · </span>}
          {note}
        </p>
      </div>
    </div>
  );
});
