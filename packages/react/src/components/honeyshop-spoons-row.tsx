"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopSpoonsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tasting spoons used today. */
  used: number;
}


/** A tasting spoons row. A tally of marks in groups of five with a stroke through each full group, and a line in words (Spoons 12 used today). The count is a prop from the counter, display only, nothing is advised. */
const HoneyshopSpoonsRow = React.forwardRef<HTMLDivElement, HoneyshopSpoonsRowProps>(({ used, className, ...props }, ref) => {
  const groups = Math.floor(used / 5);
  const rest = used % 5;
  const bar = (k: number) => (<span key={k} className="block h-6 w-0.5 bg-foreground" />);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap items-center gap-3">
        {Array.from({ length: Math.min(groups, 8) }, (_, g) => (<span key={g} className="relative flex items-center gap-1.5 px-0.5">{[0, 1, 2, 3].map(bar)}<span className="absolute inset-x-0 top-1/2 block h-0.5 -rotate-12 bg-foreground" /></span>))}
        {rest > 0 ? (<span className="flex items-center gap-1.5 px-0.5">{Array.from({ length: rest }, (_, k) => bar(k))}</span>) : null}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Spoons ${used} used today`}</p>
    </div>
  );
});
HoneyshopSpoonsRow.displayName = "HoneyshopSpoonsRow";

export { HoneyshopSpoonsRow };
