"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RentalGearFittingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  size?: string;
  fitted?: boolean;
  onFittedChange?: (fitted: boolean) => void;
}

/** Rental gear fitting row: a rented item, its size, and a fitted toggle. */
export const RentalGearFittingRow = React.forwardRef<HTMLDivElement, RentalGearFittingRowProps>(function RentalGearFittingRow(
  { className, item = "Ski boots, all mountain", size = "UK 8", fitted = false, onFittedChange, ...props }, ref
) {
  const [done, setDone] = React.useState(fitted);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">Size {size}</p>
      </div>
      <button
        type="button"
        aria-pressed={done}
        onClick={() => { setDone(!done); onFittedChange?.(!done); }}
        className={cn(
          "shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
          done ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground",
          FOCUS_RING
        )}
      >
        {done ? "Fitted" : "Mark fitted"}
      </button>
    </div>
  );
});
