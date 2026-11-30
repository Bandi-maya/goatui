"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmFlushRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Flush the block is on, counting from 1. */
  flush: number;
  /** Flushes planned for the block. */
  flushes: number;
}


/** A block flush row. A numbered square for each planned flush, ticked when past, solid when current and dashed when to come, and a line in words (Flush 2 of 3, or Flush all 3 done). Numbers are props from the desk, nothing is advised. */
const FungifarmFlushRow = React.forwardRef<HTMLDivElement, FungifarmFlushRowProps>(({ flush, flushes, className, ...props }, ref) => {
  const done = flush > flushes;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex gap-2">{Array.from({ length: flushes }, (_, i) => (<li key={i} className={cn("inline-flex h-9 w-9 items-center justify-center gap-0.5 rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i + 1 === flush ? "bg-foreground text-card" : i + 1 > flush ? "border-dashed text-foreground" : "text-foreground")}>{i + 1 < flush ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{i + 1}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done ? `Flush all ${flushes} done` : `Flush ${flush} of ${flushes}`}</p>
    </div>
  );
});
FungifarmFlushRow.displayName = "FungifarmFlushRow";

export { FungifarmFlushRow };
