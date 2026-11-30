"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopFramesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wall frames filled. */
  filled: number;
  /** Wall frame slots in all. */
  slots: number;
}


/** A wall frames row. A frame for each slot, solid when filled and an outline when empty, and a line in words (Frames 7 of 12 filled). Counts are props from the counter, display only, nothing is advised. */
const VinylshopFramesRow = React.forwardRef<HTMLDivElement, VinylshopFramesRowProps>(({ filled, slots, className, ...props }, ref) => {
  const total = Math.min(slots, 36);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-8 w-8 rounded-sm border-4 border-foreground", i < filled ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Frames ${filled} of ${slots} filled`}</p>
    </div>
  );
});
VinylshopFramesRow.displayName = "VinylshopFramesRow";

export { VinylshopFramesRow };
