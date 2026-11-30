"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrayChangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  tray?: number;
  totalTrays?: number;
  changeDate?: string;
  daysLeft?: number;
}

/** Tray change row: current aligner tray, change day and course progress. */
export const TrayChangeRow = React.forwardRef<HTMLDivElement, TrayChangeRowProps>(function TrayChangeRow(
  { className, tray = 9, totalTrays = 26, changeDate = "Sun, 6 Dec", daysLeft = 3, ...props }, ref
) {
  const pct = totalTrays > 0 ? Math.min(100, Math.round((tray / totalTrays) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">
          Tray {tray} <span className="font-normal text-muted-foreground">of {totalTrays}</span>
        </p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          change <span className="font-medium text-foreground">{changeDate}</span>
          <span className={cn("ml-1.5", daysLeft <= 1 ? "text-warning" : "")}>({daysLeft} days)</span>
        </p>
      </div>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={tray}
        aria-valuemin={0}
        aria-valuemax={totalTrays}
        aria-label={`Aligner course: tray ${tray} of ${totalTrays}`}
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
