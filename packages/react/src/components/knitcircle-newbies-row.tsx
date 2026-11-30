"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleNewbiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** First-time visitors today. */
  first: number;
  /** Regulars today. */
  regulars: number;
}


/** A first-time visitors row. A bar split into a solid part for first visits and an outline part for regulars with both counts under it, and a line in words (Newbies 3 of 14 first visit). Counts are props from the desk, display only. */
const KnitcircleNewbiesRow = React.forwardRef<HTMLDivElement, KnitcircleNewbiesRowProps>(({ first, regulars, className, ...props }, ref) => {
  const total = first + regulars;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="text-xs font-bold tabular-nums text-foreground">
        <div className="flex h-5 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${total === 0 ? 0 : (first / total) * 100}%` }} /></div>
        <div className="mt-1 flex justify-between"><span>{`${first} first`}</span><span>{`${regulars} regulars`}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Newbies ${first} of ${total} first visit`}</p>
    </div>
  );
});
KnitcircleNewbiesRow.displayName = "KnitcircleNewbiesRow";

export { KnitcircleNewbiesRow };
