"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireEdgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pairs sharpened. */
  sharpened: number;
  /** Pairs the counter lists as due. */
  due: number;
}


/** A pairs sharpened row. A pair of short blade strokes for each pair due, solid when sharpened and dashed when not yet, and a line in words (Sharpened 8 of 12 pairs, 4 to go, or Sharpened 12 of 12 pairs). Counts are props from the counter, nothing is advised. */
const RinkhireEdgeRow = React.forwardRef<HTMLDivElement, RinkhireEdgeRowProps>(({ sharpened, due, className, ...props }, ref) => {
  const d = Math.min(sharpened, due);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(due, 16) }, (_, i) => (<span key={i} className={cn("h-3 w-6 rounded-md border-2 border-foreground", i < d ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d >= due ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{d >= due ? `Sharpened ${due} of ${due} pairs` : `Sharpened ${d} of ${due} pairs, ${due - d} to go`}</p>
    </div>
  );
});
RinkhireEdgeRow.displayName = "RinkhireEdgeRow";

export { RinkhireEdgeRow };
