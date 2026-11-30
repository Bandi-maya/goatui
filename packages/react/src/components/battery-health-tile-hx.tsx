"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BatteryHealthTilePropsHx extends Base {
  /** Capacity left, 0 to 100. Good from 80, Weak from 60, below that Replace. */
  capacity: number;
  /** Charge cycles counted. */
  cycles?: number;
}

/** Battery health tile. Says Good, Weak or Replace in words. */
export const BatteryHealthTileHx = React.forwardRef<HTMLDivElement, BatteryHealthTilePropsHx>(({ capacity, cycles, className, label, ...props }, ref) => {
  const c = Math.min(100, Math.max(0, Math.round(capacity)));
  const word = c >= 80 ? "Good" : c >= 60 ? "Weak" : "Replace";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Battery health"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{c}%</p>
      <div role="progressbar" aria-label="Battery capacity" aria-valuemin={0} aria-valuemax={100} aria-valuenow={c} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full", c < 60 ? "bg-destructive" : "bg-primary")} style={{ width: `${c}%` }} /></div>
      <p className={cn("m-0 mt-1 text-xs tabular-nums", c < 60 ? "font-semibold text-destructive" : "text-muted-foreground")}>{word}{cycles !== undefined ? ` \u00b7 ${cycles} cycles` : ""}</p>
    </div>
  );
});
BatteryHealthTileHx.displayName = "BatteryHealthTileHx";
