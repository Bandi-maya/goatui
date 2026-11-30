"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookplatePullsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pulls done. */
  pulled: number;
  /** Pulls to do. */
  pulls: number;
}


/** A pulls row. A press lever for each pull to do, solid with a tick for one done and an outline lever for one waiting, and a line in words (Pulls 3 of 8 pulls done). Counts are props from the bench, display only, nothing is advised. */
const BookplatePullsRow = React.forwardRef<HTMLDivElement, BookplatePullsRowProps>(({pulled, pulls, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(pulls, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < pulled ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < pulled ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16 L14.5 5.5" /><circle cx="16" cy="4" r="2" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pulls ${pulled} of ${pulls} pulls done`}</p>
    </div>
  );
});
BookplatePullsRow.displayName = "BookplatePullsRow";

export { BookplatePullsRow };
