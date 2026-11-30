"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopDeadcountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fish lost in the delivery. */
  lost: number;
  /** Fish sent in the delivery. */
  sent: number;
}


/** A delivery losses row. A bar filled to the fish lost out of the fish sent with both counts under it, and a line in words (Deadcount 2 of 40 fish lost). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopDeadcountRow = React.forwardRef<HTMLDivElement, AquariumshopDeadcountRowProps>(({ lost, sent, className, ...props }, ref) => {
  const max = Math.max(1, sent, lost);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="h-4 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(lost / max) * 100}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>{`${lost} lost`}</span><span>{`${sent} sent`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Deadcount ${lost} of ${sent} fish lost`}</p>
    </div>
  );
});
AquariumshopDeadcountRow.displayName = "AquariumshopDeadcountRow";

export { AquariumshopDeadcountRow };
