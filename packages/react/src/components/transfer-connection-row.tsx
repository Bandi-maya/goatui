"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface TransferConnectionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  fromRoute?: string;
  toRoute?: string;
  stop?: string;
  waitMinutes?: number;
}

/** Transfer connection row: change from one route to another at a stop, with the wait and whether it is safe. */
export const TransferConnectionRow = React.forwardRef<HTMLDivElement, TransferConnectionRowProps>(function TransferConnectionRow(
  { className, fromRoute = "42", toRoute = "17", stop = "Central Interchange", waitMinutes = 6, ...props }, ref
) {
  const missed = waitMinutes < 0;
  const tight = !missed && waitMinutes < 3;
  const label = missed ? "Likely missed" : tight ? `Tight, ${waitMinutes} min` : `${waitMinutes} min wait`;
  const tone = missed ? "border-destructive/40 bg-destructive/10 text-destructive" : tight ? "border-warning/40 bg-warning/10 text-warning" : "border-success/40 bg-success/10 text-success";
  const badge = "flex h-7 min-w-7 items-center justify-center rounded-md bg-primary px-1.5 text-xs font-bold text-primary-foreground";
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className={badge}>{fromRoute}</span>
      <span aria-hidden="true" className="text-xs text-muted-foreground">to</span>
      <span className={badge}>{toRoute}</span>
      <p className="min-w-0 flex-1 break-words text-sm text-foreground">{stop}</p>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums", tone)}>{label}</span>
    </div>
  );
});
