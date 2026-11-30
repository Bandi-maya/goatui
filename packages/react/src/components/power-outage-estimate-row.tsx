"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface PowerOutageEstimateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  area?: string;
  customers?: number;
  restoreBy?: string;
  cause?: string;
  restored?: boolean;
}

/** Power outage estimate row: an affected area, homes without power and the estimated restoration time. */
export const PowerOutageEstimateRow = React.forwardRef<HTMLDivElement, PowerOutageEstimateRowProps>(function PowerOutageEstimateRow(
  { className, area = "North Millbrook feeder 4", customers = 1840, restoreBy = "Est. back by 6 PM tomorrow", cause = "Lines down near the ridge", restored = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{area}</p>
        <p className={cn("shrink-0 text-xs font-medium tabular-nums", restored ? "text-success" : "text-warning")}>{restored ? "Power restored" : `${customers.toLocaleString("en-US")} homes out`}</p>
      </div>
      {restored ? null : <p className="break-words text-xs text-foreground">{restoreBy}</p>}
      <p className="break-words text-xs text-muted-foreground">{cause}</p>
    </div>
  );
});
