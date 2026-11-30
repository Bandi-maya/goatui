"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HatshopLeadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weeks of the lead time passed. */
  done: number;
  /** Weeks promised. */
  weeks: number;
}


/** A lead time row. A track with a tick for each week, filled to the weeks passed, and a line in words (Lead 2 of 6 weeks done, or Lead all 6 weeks done). Weeks are props from the desk, nothing is advised. */
const HatshopLeadRow = React.forwardRef<HTMLDivElement, HatshopLeadRowProps>(({ done, weeks, className, ...props }, ref) => {
  const d = Math.min(done, weeks);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-6"><span className="absolute inset-x-0 top-2.5 h-1 rounded-md bg-border" /><span className="absolute left-0 top-2.5 h-1 rounded-md bg-foreground" style={{ width: `${weeks > 0 ? (d / weeks) * 100 : 0}%` }} />{Array.from({ length: weeks + 1 }, (_, i) => (<span key={i} className={cn("absolute top-1.5 h-3 w-1 -translate-x-1/2 rounded-md", i <= d ? "bg-foreground" : "bg-border")} style={{ left: `${weeks > 0 ? (i / weeks) * 100 : 0}%` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{d >= weeks ? `Lead all ${weeks} weeks done` : `Lead ${d} of ${weeks} weeks done`}</p>
    </div>
  );
});
HatshopLeadRow.displayName = "HatshopLeadRow";

export { HatshopLeadRow };
