"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopDrawersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plan chest drawers filled. */
  filled: number;
  /** Drawers in the plan chest. */
  drawers: number;
}


/** A plan chest row. A stack of drawer fronts with a handle bar on each, solid when filled and an outline when empty, and a line in words (Drawers 6 of 10 filled). Counts are props from the counter, display only, nothing is advised. */
const MapshopDrawersRow = React.forwardRef<HTMLDivElement, MapshopDrawersRowProps>(({ filled, drawers, className, ...props }, ref) => {
  const total = Math.min(drawers, 12);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex w-40 flex-col-reverse gap-0.5 rounded-md border-2 border-foreground p-0.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-4 items-center justify-center rounded-sm border-2 border-foreground", i < filled ? "bg-foreground" : "bg-card")}><span className={cn("block h-1 w-6 rounded-full", i < filled ? "bg-background" : "bg-foreground")} /></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Drawers ${filled} of ${drawers} filled`}</p>
    </div>
  );
});
MapshopDrawersRow.displayName = "MapshopDrawersRow";

export { MapshopDrawersRow };
