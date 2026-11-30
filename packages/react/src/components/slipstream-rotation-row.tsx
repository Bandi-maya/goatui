"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SlipstreamRotationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  onFront?: string;
  next?: string;
  turnKm?: number;
  groupSize?: number;
}

/** Slipstream rotation row: who is on the front of the paceline, who is next, and how long each turn lasts. */
export const SlipstreamRotationRow = React.forwardRef<HTMLDivElement, SlipstreamRotationRowProps>(function SlipstreamRotationRow(
  { className, onFront = "Tarun Bhatt", next = "Isha Reddy", turnKm = 2, groupSize = 6, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground"><span className="text-xs font-normal text-muted-foreground">On the front </span>{onFront}</p>
        <p className="break-words text-xs text-muted-foreground">Next to pull: <span className="font-medium text-foreground">{next}</span></p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold tabular-nums text-foreground">{turnKm} km</p>
        <p className="text-xs tabular-nums text-muted-foreground">{groupSize} riders</p>
      </div>
    </div>
  );
});
