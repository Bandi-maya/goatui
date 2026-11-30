"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StockingLevelBarRowProps extends Base {
  /** Amount of fish load now, in the same unit as capacity. */
  used: number;
  capacity: number;
  /** Unit text, for example "cm of fish". */
  unit?: string;
}

/** Stocking level bar. Says Room to add, Nearly full or Overstocked in words. */
export const StockingLevelBarRow = React.forwardRef<HTMLDivElement, StockingLevelBarRowProps>(({ used, capacity, unit, className, label, ...props }, ref) => {
  const cap = Math.max(1, capacity);
  const pct = Math.round((used / cap) * 100);
  const word = pct > 100 ? "Overstocked" : pct >= 85 ? "Nearly full" : "Room to add";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-baseline gap-2">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? "Stocking level"}</p>
        <p className="m-0 shrink-0 text-xs tabular-nums text-muted-foreground">{used} of {cap}{unit ? ` ${unit}` : ""} ({pct}%)</p>
      </div>
      <div role="progressbar" aria-label="Stocking level" aria-valuemin={0} aria-valuemax={cap} aria-valuenow={Math.min(cap, used)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", pct > 100 ? "bg-destructive" : "bg-primary")} style={{ width: `${Math.min(100, Math.max(0, pct))}%` }} /></div>
      <p className={cn("m-0 mt-1 text-xs font-semibold", pct > 100 ? "text-destructive" : "text-muted-foreground")}>{word}</p>
    </div>
  );
});
StockingLevelBarRow.displayName = "StockingLevelBarRow";
