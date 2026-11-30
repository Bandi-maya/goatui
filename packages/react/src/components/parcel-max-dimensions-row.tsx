"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ParcelMaxDimensionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  service?: string;
  limits?: string;
  measured?: string;
  fits?: boolean;
}

/** Parcel max dimensions row: the size limits for a service and whether the parcel measured fits. */
export const ParcelMaxDimensionsRow = React.forwardRef<HTMLDivElement, ParcelMaxDimensionsRowProps>(function ParcelMaxDimensionsRow(
  { className, service = "Medium parcel", limits = "Up to 45 x 35 x 16 cm, 5 kg", measured = "Measured 42 x 30 x 14 cm", fits = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{service}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{limits}</p>
        <p className="break-words text-xs text-muted-foreground">{measured}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", fits ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{fits ? "Fits" : "Too large"}</span>
    </div>
  );
});
