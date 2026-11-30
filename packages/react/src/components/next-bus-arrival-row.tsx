"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface NextBusArrivalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  route?: string;
  destination?: string;
  minutes?: number;
  live?: boolean;
}

/** Next bus arrival row: route number, destination and minutes away, live or scheduled. */
export const NextBusArrivalRow = React.forwardRef<HTMLDivElement, NextBusArrivalRowProps>(function NextBusArrivalRow(
  { className, route = "42", destination = "Harbour Road via Market Square", minutes = 4, live = true, ...props }, ref
) {
  const due = minutes <= 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-primary px-1.5 text-sm font-bold text-primary-foreground">{route}</span>
      <p className="min-w-0 flex-1 break-words text-sm font-medium text-foreground">{destination}</p>
      <div className="shrink-0 text-right">
        <p className={cn("text-sm font-bold tabular-nums", due ? "text-success" : "text-foreground")}>{due ? "Due" : `${minutes} min`}</p>
        <p className={cn("text-xs", live ? "text-success" : "text-muted-foreground")}>{live ? "Live" : "Scheduled"}</p>
      </div>
    </div>
  );
});
