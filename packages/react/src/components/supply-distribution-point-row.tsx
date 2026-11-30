"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface SupplyDistributionPointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  place?: string;
  supplies?: string;
  hours?: string;
  open?: boolean;
}

/** Supply distribution point row: where water, food or masks are handed out, what is there and the hours. */
export const SupplyDistributionPointRow = React.forwardRef<HTMLDivElement, SupplyDistributionPointRowProps>(function SupplyDistributionPointRow(
  { className, place = "Community hall car park, Oak Street", supplies = "Bottled water, N95 masks, baby formula", hours = "9 AM to 5 PM", open = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{place}</p>
        <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold", open ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{open ? "Open" : "Closed"}</span>
      </div>
      <p className="break-words text-xs text-foreground">{supplies}</p>
      <p className="text-xs tabular-nums text-muted-foreground">{hours}</p>
    </div>
  );
});
