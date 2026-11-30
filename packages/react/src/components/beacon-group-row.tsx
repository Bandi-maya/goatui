"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconGroupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** People booked on the climb. */
  people: number;
  /** Most people the tower allows on one climb, as the site states it. */
  limit: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A climb group row. One round cell for each person booked up to the limit and open cells for the places left, and the state in words (6 of 8 places taken, 2 left, or Full, or Over the limit of 8 by 1). The frame turns to the success token at full and the destructive token when over. Counts are props from the desk, nothing is judged beyond the comparison. */
const BeaconGroupRow = React.forwardRef<HTMLDivElement, BeaconGroupRowProps>(({ people, limit, className, ...props }, ref) => {
  const over = people > limit;
  const full = people === limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "destructive" : full ? "success" : "plain"], className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.max(limit, people) }, (_, i) => <span key={i} className={cn("block h-4 w-4 rounded-full border-2 border-foreground", i < people ? "bg-foreground" : "bg-card")} />)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : full ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{over ? `Over the limit of ${limit} by ${people - limit}` : full ? "Full" : `${people} of ${limit} places taken, ${limit - people} left`}</p>
    </div>
  );
});
BeaconGroupRow.displayName = "BeaconGroupRow";

export { BeaconGroupRow };
