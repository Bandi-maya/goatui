"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterWaitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Groups waiting at the first tee. */
  waiting: number;
  /** Minutes the hut lists for each group. */
  minEach: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A first tee wait row. A flag post for each group waiting up to eight, and a line in words (Tee wait 3 groups, 24 min at 8 min each, or Tee clear, no group waiting). The minutes are the groups waiting times the minutes each. Counts are props from the hut, nothing is advised. */
const GolfstarterWaitRow = React.forwardRef<HTMLDivElement, GolfstarterWaitRowProps>(({ waiting, minEach, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex flex-wrap items-end gap-2 text-foreground">{Array.from({ length: Math.min(waiting, 8) }, (_, i) => (<svg key={i} viewBox="0 0 14 24" className="h-7 w-4" fill="currentColor"><rect x="2" y="0" width="2" height="24" /><path d="M4 1h9l-3 4 3 4H4z" /></svg>))}{waiting > 8 ? <span className="text-xs font-bold">{`+${waiting - 8}`}</span> : null}{waiting === 0 ? <span className="h-7 w-4 rounded-md border-2 border-dashed border-border" /> : null}</div>
    <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{waiting === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{waiting === 0 ? "Tee clear, no group waiting" : `Tee wait ${plural(waiting, "group")}, ${waiting * minEach} min at ${minEach} min each`}</p>
  </div>
));
GolfstarterWaitRow.displayName = "GolfstarterWaitRow";

export { GolfstarterWaitRow };
