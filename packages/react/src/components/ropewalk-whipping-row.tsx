"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RopewalkWhippingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rope ends whipped. */
  whipped: number;
  /** Rope ends cut. */
  cut: number;
}


/** A rope ends row. An end view for each cut end, a ring with a band across it and a solid fill when whipped and a plain ring when bare, and a line in words (Whipping 5 of 8 ends whipped). Counts are props from the yard, display only, nothing is advised. */
const RopewalkWhippingRow = React.forwardRef<HTMLDivElement, RopewalkWhippingRowProps>(({ whipped, cut, className, ...props }, ref) => {
  const total = Math.min(cut, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-foreground", i < whipped ? "bg-foreground" : "bg-card")}><span className={cn("block h-1.5 w-full", i < whipped ? "bg-background" : "bg-foreground")} /></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Whipping ${whipped} of ${cut} ${cut === 1 ? "end" : "ends"} whipped`}</p>
    </div>
  );
});
RopewalkWhippingRow.displayName = "RopewalkWhippingRow";

export { RopewalkWhippingRow };
