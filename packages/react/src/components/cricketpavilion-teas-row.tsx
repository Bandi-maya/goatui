"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionTeasRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Teas ready to serve. */
  ready: number;
  /** Teas expected. */
  expected: number;
}


/** A match teas row. The ready count over the expected count and a thin bar under it, and a line in words (Teas 22 of 26 ready, 4 to come, or Teas all 26 ready). Counts are props from the desk, nothing is advised. */
const CricketpavilionTeasRow = React.forwardRef<HTMLDivElement, CricketpavilionTeasRowProps>(({ ready, expected, className, ...props }, ref) => {
  const r = Math.min(ready, expected);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p aria-hidden className="text-lg font-bold tabular-nums text-foreground">{`${r} / ${expected}`}</p>
      <span aria-hidden className="relative mt-1 block h-2 rounded-md border-2 border-foreground"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${expected > 0 ? (r / expected) * 100 : 0}%` }} /></span>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{r >= expected ? `Teas all ${expected} ready` : `Teas ${r} of ${expected} ready, ${expected - r} to come`}</p>
    </div>
  );
});
CricketpavilionTeasRow.displayName = "CricketpavilionTeasRow";

export { CricketpavilionTeasRow };
