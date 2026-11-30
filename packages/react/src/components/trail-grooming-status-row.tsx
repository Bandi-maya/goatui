"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TrailSurface = "corduroy" | "powder" | "icy" | "slush";

export interface TrailGroomingStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  trail?: string;
  groomedAt?: string;
  surface?: TrailSurface;
}

const TONE: Record<TrailSurface, string> = {
  corduroy: "border-success/40 bg-success/10 text-success",
  powder: "border-primary/40 bg-primary/10 text-primary",
  icy: "border-destructive/40 bg-destructive/10 text-destructive",
  slush: "border-warning/40 bg-warning/10 text-warning",
};

/** Trail grooming status row: when the trail was groomed and the surface to expect. */
export const TrailGroomingStatusRow = React.forwardRef<HTMLDivElement, TrailGroomingStatusRowProps>(function TrailGroomingStatusRow(
  { className, trail = "Eagle Ridge to Lower Meadow", groomedAt = "Groomed 6:10 AM", surface = "corduroy", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-start justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{trail}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{groomedAt}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[surface])}>{surface}</span>
    </div>
  );
});
