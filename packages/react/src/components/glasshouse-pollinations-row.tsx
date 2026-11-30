"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshousePollinationsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pollinations done. */
  pollinated: number;
  /** Pollinations to do. */
  pollinations: number;
}


/** A pollinations row. A bloom head for each pollination to do, solid with a tick for one done and an outline for one waiting, and a line in words (Pollinations 3 of 6 pollinations done). Counts are props from the bench, display only, nothing is advised. */
const GlasshousePollinationsRow = React.forwardRef<HTMLDivElement, GlasshousePollinationsRowProps>(({pollinated, pollinations, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(pollinations, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < pollinated ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < pollinated ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="10" cy="10" r="2.2" /><path d="M10 2.5v3 M10 14.5v3 M2.5 10h3 M14.5 10h3 M4.7 4.7l2.1 2.1 M13.2 13.2l2.1 2.1 M15.3 4.7l-2.1 2.1 M6.8 13.2l-2.1 2.1" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pollinations ${pollinated} of ${pollinations} pollinations done`}</p>
    </div>
  );
});
GlasshousePollinationsRow.displayName = "GlasshousePollinationsRow";

export { GlasshousePollinationsRow };
