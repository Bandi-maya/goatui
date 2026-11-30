"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ParcelAndMailRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  recipient?: string;
  item?: string;
  leftAt?: string;
  collected?: boolean;
}

/** Parcel and mail row: a parcel or letter for a housemate, where it was left and whether it has been collected. */
export const ParcelAndMailRow = React.forwardRef<HTMLDivElement, ParcelAndMailRowProps>(function ParcelAndMailRow(
  { className, recipient = "For Nikhil, room 2", item = "Medium box from a courier", leftAt = "Left on the hall shelf", collected = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{recipient}</p>
        <p className="break-words text-xs text-muted-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{leftAt}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", collected ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{collected ? "Collected" : "Waiting"}</span>
    </div>
  );
});
