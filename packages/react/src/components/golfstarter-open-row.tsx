"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GolfstarterOpenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Holes open for play. */
  open: number;
  /** Holes on the course. */
  holes?: number;
}


/** A holes open row. A row of flag cells, one for each hole, solid when open and crossed dashed when shut, and a line in words (Holes 16 of 18 open, 2 shut, or All 18 holes open). Holes default to eighteen. Counts are props from the hut, nothing is advised. */
const GolfstarterOpenRow = React.forwardRef<HTMLDivElement, GolfstarterOpenRowProps>(({ open, holes = 18, className, ...props }, ref) => {
  const o = Math.min(open, holes);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-0.5">{Array.from({ length: holes }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-t-md border-2 border-foreground", i < o ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o >= holes ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{o >= holes ? `All ${holes} holes open` : `Holes ${o} of ${holes} open, ${holes - o} shut`}</p>
    </div>
  );
});
GolfstarterOpenRow.displayName = "GolfstarterOpenRow";

export { GolfstarterOpenRow };
