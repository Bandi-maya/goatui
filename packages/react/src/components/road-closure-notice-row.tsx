"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface RoadClosureNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  road?: string;
  reason?: string;
  detour?: string;
  reopened?: boolean;
}

/** Road closure notice row: a closed road, why it is closed and the suggested detour. */
export const RoadClosureNoticeRow = React.forwardRef<HTMLDivElement, RoadClosureNoticeRowProps>(function RoadClosureNoticeRow(
  { className, road = "Highway 9 between Millbrook and the quarry turn", reason = "Fire on the roadside", detour = "Use Orchard Road and Lower Mill Lane", reopened = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{road}</p>
        <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold", reopened ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{reopened ? "Reopened" : "Closed"}</span>
      </div>
      <p className="break-words text-xs text-muted-foreground">{reason}</p>
      {reopened ? null : <p className="mt-0.5 break-words text-xs text-foreground">Detour: {detour}</p>}
    </div>
  );
});
