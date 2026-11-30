"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RegroupPointRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  place?: string;
  atKm?: number;
  rule?: string;
  estimatedTime?: string;
}

/** Regroup point row: where the group waits, how far in, and the waiting rule. */
export const RegroupPointRow = React.forwardRef<HTMLDivElement, RegroupPointRowProps>(function RegroupPointRow(
  { className, place = "Hilltop shelter, after the main climb", atKm = 41, rule = "Wait until the last rider is in, then roll together", estimatedTime = "about 7:55 AM", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs font-semibold tabular-nums text-primary">{atKm} km</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{place}</p>
        <p className="break-words text-xs text-muted-foreground">{rule} · {estimatedTime}</p>
      </div>
    </div>
  );
});
