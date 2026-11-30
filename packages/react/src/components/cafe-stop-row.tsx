"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CafeStopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  atKm?: number;
  stopMinutes?: number;
  note?: string;
  hasBikeRacks?: boolean;
}

/** Cafe stop row: the mid-ride coffee stop with its distance marker, stop length and bike parking. */
export const CafeStopRow = React.forwardRef<HTMLDivElement, CafeStopRowProps>(function CafeStopRow(
  { className, name = "Millwheel Bakehouse", atKm = 46, stopMinutes = 25, note = "Order ahead, they open at 7:30 AM", hasBikeRacks = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs font-semibold tabular-nums text-primary">{atKm} km</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name} <span className="font-normal tabular-nums text-muted-foreground">· {stopMinutes} min stop</span></p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", hasBikeRacks ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>{hasBikeRacks ? "Bike racks" : "No racks"}</span>
    </div>
  );
});
