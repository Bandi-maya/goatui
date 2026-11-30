"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LaundryMachineTurnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  machine?: string;
  turn?: string;
  state?: "free" | "running" | "waiting";
}

/** Laundry machine turn row: a machine with whose turn it is and whether it is free, running or waiting to be emptied. */
export const LaundryMachineTurnRow = React.forwardRef<HTMLDivElement, LaundryMachineTurnRowProps>(function LaundryMachineTurnRow(
  { className, machine = "Washer 1, basement", turn = "Arjun, started 6:10 PM", state = "running", ...props }, ref
) {
  const labels = { free: "Free", running: "Running", waiting: "Waiting to empty" } as const;
  const tone = { free: "border-success/40 bg-success/10 text-success", running: "border-primary/40 bg-primary/10 text-primary", waiting: "border-warning/40 bg-warning/10 text-warning" } as const;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{machine}</p>
        <p className="break-words text-xs text-muted-foreground">{turn}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", tone[state])}>{labels[state]}</span>
    </div>
  );
});
