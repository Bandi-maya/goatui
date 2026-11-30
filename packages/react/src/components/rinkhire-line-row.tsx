"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireLineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Skaters waiting at the counter. */
  waiting: number;
  /** Minutes the counter lists for each. */
  minEach: number;
}


/** A counter line row. A row of small figures, a round head over a short body, one for each skater waiting up to ten, and a line in words (Line 4 waiting, 8 min at 2 min each, or Line clear, nobody waiting). The minutes are the skaters waiting times the minutes each. Counts are props from the counter, nothing is advised. */
const RinkhireLineRow = React.forwardRef<HTMLDivElement, RinkhireLineRowProps>(({ waiting, minEach, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex flex-wrap gap-2 text-foreground">{Array.from({ length: Math.min(waiting, 10) }, (_, i) => (<svg key={i} viewBox="0 0 16 22" className="h-6 w-4" fill="currentColor"><circle cx="8" cy="5" r="4" /><rect x="2" y="11" width="12" height="11" rx="3" /></svg>))}{waiting > 10 ? <span className="self-center text-xs font-bold">{`+${waiting - 10}`}</span> : null}{waiting === 0 ? <span className="h-6 w-4 rounded-md border-2 border-dashed border-border" /> : null}</div>
    <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{waiting === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{waiting === 0 ? "Line clear, nobody waiting" : `Line ${waiting} waiting, ${waiting * minEach} min at ${minEach} min each`}</p>
  </div>
));
RinkhireLineRow.displayName = "RinkhireLineRow";

export { RinkhireLineRow };
