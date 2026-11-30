"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WaterChangeCountdownTileProps extends Base {
  /** Whole days until the change. Zero is today, negative is overdue. */
  daysLeft: number;
  /** Share of the tank to change, for example 25. */
  percent?: number;
}

/** Water change countdown tile. The timing is written out. */
export const WaterChangeCountdownTile = React.forwardRef<HTMLDivElement, WaterChangeCountdownTileProps>(({ daysLeft, percent, className, label, ...props }, ref) => {
  const text = daysLeft < 0 ? `Overdue by ${-daysLeft} ${daysLeft === -1 ? "day" : "days"}` : daysLeft === 0 ? "Due today" : `In ${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border bg-card p-3", daysLeft < 0 ? "border-destructive" : "border-border", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Next water change"}</p>
      <p className={cn("m-0 mt-1 text-xl font-bold tabular-nums", daysLeft < 0 ? "text-destructive" : "text-foreground")}>{text}</p>
      {percent !== undefined && <p className="m-0 text-xs tabular-nums text-muted-foreground">Change {percent}% of the water</p>}
    </div>
  );
});
WaterChangeCountdownTile.displayName = "WaterChangeCountdownTile";
