"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseDeadheadsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deadheads snipped. */
  deadheaded: number;
  /** Deadheads to snip. */
  deadheads: number;
}


/** A deadheads row. A drooping head for each deadhead to snip, solid with a tick for one snipped and an outline for one waiting, and a line in words (Deadheads 3 of 7 deadheads snipped). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseDeadheadsRow = React.forwardRef<HTMLDivElement, GlasshouseDeadheadsRowProps>(({deadheaded, deadheads, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(deadheads, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < deadheaded ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < deadheaded ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 18 V10" /><path d="M8 10 C8 5.5 12.5 6 13.8 3.5" /><circle cx="14.4" cy="3.2" r="1.5" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Deadheads ${deadheaded} of ${deadheads} deadheads snipped`}</p>
    </div>
  );
});
GlasshouseDeadheadsRow.displayName = "GlasshouseDeadheadsRow";

export { GlasshouseDeadheadsRow };
