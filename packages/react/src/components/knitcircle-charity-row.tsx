"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleCharityRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items made so far. */
  made: number;
  /** Target number of items. */
  target: number;
  /** What is being made, in the plural, such as hats. */
  item: string;
}


/** A charity makes row. A bar filled to the items made out of the target with the numbers beside it, and a line in words (Charity 34 of 50 hats made). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleCharityRow = React.forwardRef<HTMLDivElement, KnitcircleCharityRowProps>(({ made, target, item, className, ...props }, ref) => {
  const max = Math.max(1, target, made);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(made / max) * 100}%` }} /></span>
        <span className="shrink-0">{`${made}/${target}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Charity ${made} of ${target} ${item} made`}</p>
    </div>
  );
});
KnitcircleCharityRow.displayName = "KnitcircleCharityRow";

export { KnitcircleCharityRow };
