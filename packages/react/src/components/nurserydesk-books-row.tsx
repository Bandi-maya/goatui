"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskBooksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Book bags swapped so far. */
  swapped: number;
  /** Book bags in the week's round. */
  bags: number;
}


/** A reading book bags row. A book shape for each bag up to twelve, solid with a spine line when swapped and dashed when not yet, and a line in words (Books 6 of 9 bags swapped, 3 left, or All 9 book bags swapped). Counts are props from the desk, nothing is advised. */
const NurserydeskBooksRow = React.forwardRef<HTMLDivElement, NurserydeskBooksRowProps>(({ swapped, bags, className, ...props }, ref) => {
  const s = Math.min(swapped, bags);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(bags, 12) }, (_, i) => (<span key={i} className={cn("relative h-7 w-6 rounded-md border-2 border-foreground", i < s ? "bg-foreground" : "border-dashed bg-card")}><span className={cn("absolute inset-y-0 left-1 w-0.5", i < s ? "bg-card" : "bg-foreground")} /></span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{s >= bags ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s >= bags ? `All ${bags} book bags swapped` : `Books ${s} of ${bags} bags swapped, ${bags - s} left`}</p>
    </div>
  );
});
NurserydeskBooksRow.displayName = "NurserydeskBooksRow";

export { NurserydeskBooksRow };
