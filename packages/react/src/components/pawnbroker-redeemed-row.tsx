"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerRedeemedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pledges redeemed this month. */
  redeemed: number;
  /** Pledges forfeited this month. */
  forfeited: number;
}


/** A month outcomes row. One bar split into a solid part for the pledges redeemed and an outlined part for those forfeited, each with its count, and a line in words (Redeemed 18 this month, 5 forfeited, 78% redeemed). Counts are props from the desk, nothing is advised. */
const PawnbrokerRedeemedRow = React.forwardRef<HTMLDivElement, PawnbrokerRedeemedRowProps>(({ redeemed, forfeited, className, ...props }, ref) => {
  const total = redeemed + forfeited;
  const pct = total === 0 ? 0 : Math.round((redeemed / total) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">
        <span className="bg-foreground" style={{ width: `${pct}%` }} />
        <span className="flex-1 border-l-2 border-foreground" />
      </div>
      <div aria-hidden className="mt-1.5 flex gap-4 text-xs font-bold tabular-nums text-foreground">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />{`redeemed ${redeemed}`}</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" />{`forfeited ${forfeited}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{total === 0 ? "Redeemed none this month" : `Redeemed ${redeemed} this month, ${forfeited} forfeited, ${pct}% redeemed`}</p>
    </div>
  );
});
PawnbrokerRedeemedRow.displayName = "PawnbrokerRedeemedRow";

export { PawnbrokerRedeemedRow };
