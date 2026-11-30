"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TripLogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  date?: string;
  from?: string;
  to?: string;
  distanceKm?: number;
  durationMin?: number;
  purpose?: "business" | "personal";
}

/** Trip log row: route, distance, duration and a business/personal tag. */
export const TripLogRow = React.forwardRef<HTMLDivElement, TripLogRowProps>(function TripLogRow(
  { className, date = "Nov 27", from = "HSR Layout", to = "Whitefield", distanceKm = 18.4, durationMin = 52, purpose = "business", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>
      <span className="min-w-0 flex-1 break-words text-sm text-foreground">{from} &rarr; {to}</span>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{distanceKm} km · {durationMin}m</span>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", purpose === "business" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
        {purpose}
      </span>
    </div>
  );
});
