"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterBackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Groups back in. */
  back: number;
  /** Groups that went out. */
  wentOut: number;
}


/** A groups back in row. A trail of group dots from the tee to the clubhouse, solid when back and dashed when still out, and a line in words (Back 5 of 8 groups, 3 out, or All 8 groups back). Counts are props from the hut, nothing is advised. */
const GolfstarterBackRow = React.forwardRef<HTMLDivElement, GolfstarterBackRowProps>(({ back, wentOut, className, ...props }, ref) => {
  const b = Math.min(back, wentOut);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1">{Array.from({ length: Math.min(wentOut, 16) }, (_, i) => (<React.Fragment key={i}>{i > 0 ? <span className="h-0.5 flex-1 bg-foreground" /> : null}<span className={cn("h-4 w-4 shrink-0 rounded-full border-2 border-foreground", i < b ? "bg-foreground" : "border-dashed bg-card")} /></React.Fragment>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{b >= wentOut ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{b >= wentOut ? `All ${wentOut} groups back` : `Back ${b} of ${wentOut} groups, ${wentOut - b} out`}</p>
    </div>
  );
});
GolfstarterBackRow.displayName = "GolfstarterBackRow";

export { GolfstarterBackRow };
