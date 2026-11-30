"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireBackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs handed back. */
  returned: number;
  /** Pairs that went out. */
  wentOut: number;
}


/** A pairs handed back row. A tray line with one pair mark for each pair out, solid when back and dashed when still out, and a line in words (Back 22 of 36 pairs, 14 out, or All 36 pairs back). Counts are props from the counter, nothing is advised. */
const RinkhireBackRow = React.forwardRef<HTMLDivElement, RinkhireBackRowProps>(({ returned, wentOut, className, ...props }, ref) => {
  const r = Math.min(returned, wentOut);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(wentOut, 24) }, (_, i) => (<span key={i} className={cn("h-4 w-5 rounded-md border-2 border-foreground", i < r ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{r >= wentOut ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{r >= wentOut ? `All ${wentOut} pairs back` : `Back ${r} of ${wentOut} pairs, ${wentOut - r} out`}</p>
    </div>
  );
});
RinkhireBackRow.displayName = "RinkhireBackRow";

export { RinkhireBackRow };
