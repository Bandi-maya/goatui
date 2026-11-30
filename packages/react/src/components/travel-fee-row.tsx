"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TravelFeeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  location?: string;
  km?: number;
  freeWithinKm?: number;
  perKm?: number;
}

/** Travel fee row: shoot location, distance and the travel fee beyond the free radius. */
export const TravelFeeRow = React.forwardRef<HTMLDivElement, TravelFeeRowProps>(function TravelFeeRow(
  { className, location = "Lakeside boathouse, Hussain Sagar", km = 38, freeWithinKm = 20, perKm = 25, ...props }, ref
) {
  const fee = Math.max(0, km - freeWithinKm) * perKm;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{location}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{km} km · free within {freeWithinKm} km</p>
      </div>
      <p className={cn("shrink-0 text-sm font-semibold tabular-nums", fee === 0 ? "text-success" : "text-foreground")}>{fee === 0 ? "No fee" : fee.toLocaleString("en-IN")}</p>
    </div>
  );
});
