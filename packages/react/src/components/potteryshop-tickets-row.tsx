"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopTicketsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price tickets printed. */
  printed: number;
  /** Pieces needing a ticket. */
  pieces: number;
}


/** A price tickets row. A tag for each piece with a hole at one end, solid when printed and an outline when not, and a line in words (Tickets 12 of 20 printed). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopTicketsRow = React.forwardRef<HTMLDivElement, PotteryshopTicketsRowProps>(({ printed, pieces, className, ...props }, ref) => {
  const total = Math.min(pieces, 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-5 w-9 items-center rounded-md border-2 border-foreground pl-1", i < printed ? "bg-foreground" : "bg-card")}><span className={cn("block h-2 w-2 rounded-full border-2 border-foreground", i < printed ? "bg-background" : "bg-card")} /></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tickets ${printed} of ${pieces} printed`}</p>
    </div>
  );
});
PotteryshopTicketsRow.displayName = "PotteryshopTicketsRow";

export { PotteryshopTicketsRow };
