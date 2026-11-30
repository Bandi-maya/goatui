"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FreshBatchTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Item name. */
  item: string;
  /** When the batch came out, for example 6:30 am. */
  bakedAt: string;
  /** Pieces left. */
  left: number;
  /** Pieces in the batch. */
  total: number;
}

/** A daily fresh batch tile. The item, the bake time, a segmented bar of the batch (solid for what is left, outlined for what is gone) and a count in words. Under a quarter left says Nearly gone, and none left says Sold out. */
const FreshBatchTile = React.forwardRef<HTMLDivElement, FreshBatchTileProps>(({ item, bakedAt, left, total, className, ...props }, ref) => {
  const l = Math.max(0, Math.min(total, left));
  const state = l === 0 ? "Sold out" : l / total <= 0.25 ? "Nearly gone" : "Fresh";
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border bg-card p-4", l === 0 ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Baked {bakedAt}</p>
          <p className="text-base font-semibold text-foreground">{item}</p>
        </div>
        <span className={cn("shrink-0 rounded-md border-2 px-2 py-0.5 text-xs font-semibold", state === "Fresh" ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground", state === "Sold out" && "border-dashed")}>{state}</span>
      </div>
      <div role="meter" aria-label="Pieces left" aria-valuemin={0} aria-valuemax={total} aria-valuenow={l} className="mt-3 flex gap-0.5">
        {Array.from({ length: total }, (_, i) => <span key={i} className={cn("h-3 flex-1 rounded-sm border border-foreground", i < l ? "bg-foreground" : "bg-transparent")} />)}
      </div>
      <p className="mt-2 text-sm tabular-nums text-foreground">{l} of {total} left</p>
    </div>
  );
});
FreshBatchTile.displayName = "FreshBatchTile";

export { FreshBatchTile };
