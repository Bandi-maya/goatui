"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface BikeStorageSpaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  space?: string;
  holder?: string;
  taken?: boolean;
}

/** Bike storage space row: a bike rack space with who uses it and whether it is taken or free. */
export const BikeStorageSpaceRow = React.forwardRef<HTMLDivElement, BikeStorageSpaceRowProps>(function BikeStorageSpaceRow(
  { className, space = "Rack 3, shed", holder = "Kavya, blue road bike", taken = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{space}</p>
        <p className="break-words text-xs text-muted-foreground">{holder}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", taken ? "border-border bg-muted text-muted-foreground" : "border-success/40 bg-success/10 text-success")}>{taken ? "Taken" : "Free"}</span>
    </div>
  );
});
