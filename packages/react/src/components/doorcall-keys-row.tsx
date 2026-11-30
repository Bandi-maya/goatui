"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallKeysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Keys cut so far. */
  cut: number;
  /** Keys the job asks for. */
  requested: number;
}


/** A keys cut row. One key shaped cell per key asked for, filled for each one cut, and a line in words (Keys 2 of 4 cut, 2 left, or All 4 keys cut). Counts are props from the desk, nothing is advised. */
const DoorcallKeysRow = React.forwardRef<HTMLDivElement, DoorcallKeysRowProps>(({ cut, requested, className, ...props }, ref) => {
  const c = Math.min(cut, requested);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-2">{Array.from({ length: requested }, (_, i) => (<span key={i} className="flex h-5 flex-1 items-center"><span className={cn("h-5 w-5 shrink-0 rounded-md border-2 border-foreground", i < c ? "bg-foreground" : "bg-card")} /><span className={cn("h-1 flex-1 border-y-2 border-foreground", i < c ? "bg-foreground" : "bg-card")} /></span>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{c >= requested ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{c >= requested ? `All ${requested} keys cut` : `Keys ${c} of ${requested} cut, ${requested - c} left`}</p>
    </div>
  );
});
DoorcallKeysRow.displayName = "DoorcallKeysRow";

export { DoorcallKeysRow };
