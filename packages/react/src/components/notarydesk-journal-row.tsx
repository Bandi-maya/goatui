"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskJournalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Acts logged in the journal. */
  logged: number;
  /** Acts done. */
  acts: number;
}


/** A journal entries row. A column of ruled lines, one for each act, filled as entries are logged, and a line in words (Journal 3 of 4 acts logged, 1 to go, or Journal all 4 acts logged). Counts are props from the desk, nothing is advised. */
const NotarydeskJournalRow = React.forwardRef<HTMLDivElement, NotarydeskJournalRowProps>(({ logged, acts, className, ...props }, ref) => {
  const l = Math.min(logged, acts);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1">{Array.from({ length: Math.min(acts, 8) }, (_, i) => (<span key={i} className={cn("block h-3 rounded-md border-2 border-foreground", i < l ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{l >= acts ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{l >= acts ? `Journal all ${acts} acts logged` : `Journal ${l} of ${acts} acts logged, ${acts - l} to go`}</p>
    </div>
  );
});
NotarydeskJournalRow.displayName = "NotarydeskJournalRow";

export { NotarydeskJournalRow };
