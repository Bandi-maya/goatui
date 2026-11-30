"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomTiersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stack tiers loaded. */
  loaded: number;
  /** Tiers in the kiln stack. */
  tiers: number;
}


/** A kiln stack tiers row. A numbered tier for each level stacked from the bottom, solid when loaded and dashed when empty, and a line in words (Tiers 3 of 5 loaded, or Tiers all 5 loaded). Counts are props from the desk, nothing is advised. */
const KilnroomTiersRow = React.forwardRef<HTMLDivElement, KilnroomTiersRowProps>(({ loaded, tiers, className, ...props }, ref) => {
  const l = Math.min(loaded, tiers);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-end gap-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex w-24 shrink-0 flex-col-reverse gap-1">{Array.from({ length: Math.min(tiers, 10) }, (_, i) => (<li key={i} className={cn("flex h-5 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i < l ? "bg-foreground text-card" : "border-dashed text-foreground")}>{i + 1}</li>))}</ol>
      <p role="status" className="text-xs font-semibold text-foreground">{l >= tiers ? `Tiers all ${tiers} loaded` : `Tiers ${l} of ${tiers} loaded`}</p>
    </div>
  );
});
KilnroomTiersRow.displayName = "KilnroomTiersRow";

export { KilnroomTiersRow };
