"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface LastBusWarningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  route?: string;
  stop?: string;
  leavesAt?: string;
  minutesLeft?: number;
}

/** Last bus warning row: the last bus of the night from a stop, with minutes left and rising urgency. */
export const LastBusWarningRow = React.forwardRef<HTMLDivElement, LastBusWarningRowProps>(function LastBusWarningRow(
  { className, route = "42", stop = "Market Square, bay C", leavesAt = "Last bus 11:48 PM", minutesLeft = 24, ...props }, ref
) {
  const gone = minutesLeft <= 0;
  const urgent = !gone && minutesLeft <= 10;
  const soon = !gone && !urgent && minutesLeft <= 30;
  const label = gone ? "Already left" : `${minutesLeft} min left`;
  const tone = gone ? "border-border bg-muted text-muted-foreground" : urgent ? "border-destructive/40 bg-destructive/10 text-destructive" : soon ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  return (
    <div ref={ref} role={urgent ? "alert" : undefined} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md bg-primary px-1.5 text-sm font-bold text-primary-foreground">{route}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{stop}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{leavesAt}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums", tone)}>{label}</span>
    </div>
  );
});
