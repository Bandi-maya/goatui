"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TripCountdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  /** Trip name, e.g. "Goa with the team". */
  title?: string;
  /** Destination, e.g. "Goa". */
  destination?: string;
  daysLeft?: number;
  /** Departure date line, e.g. "Fri 12 Dec". */
  departureLine?: string;
}

/** Trip countdown tile: days until departure for an upcoming trip. */
export const TripCountdownTile = React.forwardRef<HTMLDivElement, TripCountdownTileProps>(function TripCountdownTile(
  { className, title, destination, daysLeft, departureLine, ...props }, ref
) {
  const imminent = daysLeft != null && daysLeft <= 3;
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs items-center gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="shrink-0 text-center">
        <p className={cn("text-3xl font-bold tabular-nums", imminent ? "text-primary" : "text-foreground")}>{daysLeft ?? "—"}</p>
        <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{daysLeft === 1 ? "day" : "days"}</p>
      </div>
      <div className="min-w-0 border-l border-border pl-4">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        <p className="truncate text-xs text-muted-foreground">
          {destination}
          {destination && departureLine && " · "}
          {departureLine}
        </p>
      </div>
    </div>
  );
});
