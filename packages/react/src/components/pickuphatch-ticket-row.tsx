"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchTicketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Number the hatch is serving now. */
  serving: number;
  /** Number on the person's ticket. */
  mine: number;
}


/** A ticket number row. A number line from the number served to the ticket with a ring on the ticket and a line in words (Serving 41, ticket 44, 3 ahead, or Serving 44, ticket 44, your turn, or Serving 46, ticket 44, passed by 2). Numbers are props from the hatch, nothing is advised. */
const PickuphatchTicketRow = React.forwardRef<HTMLDivElement, PickuphatchTicketRowProps>(({ serving, mine, className, ...props }, ref) => {
  const cells = Math.min(Math.abs(mine - serving) + 1, 12);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", mine < serving ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1">{Array.from({ length: cells }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2", i === cells - 1 ? "border-4 border-foreground bg-card" : i === 0 ? "border-foreground bg-foreground" : "border-dashed border-foreground bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{mine > serving ? `Serving ${serving}, ticket ${mine}, ${mine - serving} ahead` : mine === serving ? `Serving ${serving}, ticket ${mine}, your turn` : `Serving ${serving}, ticket ${mine}, passed by ${serving - mine}`}</p>
    </div>
  );
});
PickuphatchTicketRow.displayName = "PickuphatchTicketRow";

export { PickuphatchTicketRow };
