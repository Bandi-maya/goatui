"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PharmacyhatchTalliesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items counted. */
  counted: number;
  /** Items on the tray. */
  items: number;
}


/** A tallies row. Tally gates of five for the items counted, one stroke each with a slash across every fifth, and a line in words (Tallies 24 of 30 counted). Counts are props from the counter, display only, nothing is advised. */
const PharmacyhatchTalliesRow = React.forwardRef<HTMLDivElement, PharmacyhatchTalliesRowProps>(({ counted, items, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2 text-foreground">{Array.from({ length: Math.ceil(Math.min(counted, 60) / 5) }, (_, g) => { const n = Math.min(5, Math.min(counted, 60) - g * 5); return (<li key={g}><svg aria-hidden viewBox="0 0 28 24" className="h-6 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">{Array.from({ length: Math.min(n, 4) }, (_, k) => (<path key={k} d={`M${4 + k * 6} 3v18`} />))}{n === 5 ? <path d="M1 18L27 6" /> : null}</svg></li>); })}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tallies ${counted} of ${items} counted`}</p>
    </div>
  );
});
PharmacyhatchTalliesRow.displayName = "PharmacyhatchTalliesRow";

export { PharmacyhatchTalliesRow };
