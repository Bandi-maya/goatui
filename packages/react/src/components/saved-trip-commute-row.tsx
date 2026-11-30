"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SavedTripCommuteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  from?: string;
  to?: string;
  usualTime?: string;
  onGo?: () => void;
}

/** Saved trip commute row: a saved commute with its endpoints, usual time and a one tap go. */
export const SavedTripCommuteRow = React.forwardRef<HTMLDivElement, SavedTripCommuteRowProps>(function SavedTripCommuteRow(
  { className, name = "Morning commute", from = "Elm Grove", to = "Central Hospital", usualTime = "Usually 8:05 AM, 28 min", onGo, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name}</p>
        <p className="break-words text-xs text-muted-foreground">{from} to {to}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{usualTime}</p>
      </div>
      <button type="button" onClick={onGo} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Go</button>
    </div>
  );
});
