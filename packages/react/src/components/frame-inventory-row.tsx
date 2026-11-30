"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FrameInventoryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Item name, for example Deep frames. */
  item: string;
  /** Count on hand. */
  have: number;
  /** Count needed for the season. */
  need: number;
}

/** An equipment and frame inventory row. Item, on hand over needed with a bar, and a state in words: Enough (success) or Short by 12 (warning). Shows how many spare there are when over. */
const FrameInventoryRow = React.forwardRef<HTMLDivElement, FrameInventoryRowProps>(({ item, have, need, className, ...props }, ref) => {
  const short = have < need;
  const pct = Math.min(100, Math.round((have / Math.max(1, need)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", short ? "border-warning" : "border-success", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-sm font-bold tabular-nums text-foreground">{have} of {need}</p></div>
      <div role="progressbar" aria-label={`${item} on hand`} aria-valuemin={0} aria-valuemax={need} aria-valuenow={Math.min(have, need)} className="mt-1.5 h-2 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", short ? "bg-warning" : "bg-success")} style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{short ? `Short by ${need - have}` : have > need ? `Enough, ${have - need} spare` : "Enough"}</p>
    </div>
  );
});
FrameInventoryRow.displayName = "FrameInventoryRow";

export { FrameInventoryRow };
