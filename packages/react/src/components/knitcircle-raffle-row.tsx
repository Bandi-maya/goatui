"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleRaffleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tickets sold. */
  sold: number;
  /** Tickets printed. */
  printed: number;
}


/** A raffle tickets row. A stub for each ticket, solid when sold and an outline when not, and a line in words (Raffle 60 of 100 tickets sold). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleRaffleRow = React.forwardRef<HTMLDivElement, KnitcircleRaffleRowProps>(({ sold, printed, className, ...props }, ref) => {
  const total = Math.min(printed, 50);
  const shown = Math.min(sold, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-4 w-6 rounded-md border-2 border-foreground", i < shown ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Raffle ${sold} of ${printed} tickets sold`}</p>
    </div>
  );
});
KnitcircleRaffleRow.displayName = "KnitcircleRaffleRow";

export { KnitcircleRaffleRow };
