"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface AirportFixedFareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  route?: string;
  fare?: string;
  includes?: string;
  metered?: boolean;
}

/** Airport fixed fare row: a set price for a city to airport run, or metered when no fixed fare applies. */
export const AirportFixedFareRow = React.forwardRef<HTMLDivElement, AirportFixedFareRowProps>(function AirportFixedFareRow(
  { className, route = "City centre to the airport", fare = "$38", includes = "Tolls and parking fee included", metered = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{route}</p>
        <p className="break-words text-xs text-muted-foreground">{metered ? "No fixed fare. Meter applies" : includes}</p>
      </div>
      {metered ? <span className="shrink-0 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">Metered</span> : <span className="shrink-0 text-lg font-bold tabular-nums text-foreground">{fare}</span>}
    </div>
  );
});
