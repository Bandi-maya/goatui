"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseTieInsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tie-ins tied. */
  tied: number;
  /** Tie-ins to tie. */
  tieIns: number;
}


/** A tie-ins row. A cane and loop for each tie-in to tie, solid with a tick for one tied and an outline for one waiting, and a line in words (Tie-ins 4 of 9 tie-ins tied). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseTieInsRow = React.forwardRef<HTMLDivElement, GlasshouseTieInsRowProps>(({tied, tieIns, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(tieIns, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < tied ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < tied ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 18 V2" /><circle cx="11.5" cy="9" r="3.2" /><path d="M7 9 h1.6" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tie-ins ${tied} of ${tieIns} tie-ins tied`}</p>
    </div>
  );
});
GlasshouseTieInsRow.displayName = "GlasshouseTieInsRow";

export { GlasshouseTieInsRow };
