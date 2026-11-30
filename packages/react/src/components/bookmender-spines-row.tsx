"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderSpinesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spines done. */
  done: number;
  /** Spines booked in. */
  booked: number;
}


/** A spines row. A tall spine with bands for each spine booked, solid with a tick for one done and an outline for one to do, and a line in words (Spines 4 of 7 done). Counts are props from the bench, display only, nothing is advised. */
const BookmenderSpinesRow = React.forwardRef<HTMLDivElement, BookmenderSpinesRowProps>(({ done, booked, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(booked, 20) }, (_, i) => (<li key={i} className={cn("flex h-10 w-5 flex-col items-center justify-between rounded-sm border-2 border-foreground py-1", i < done ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="block h-0.5 w-3 bg-current" />{i < done ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}<span className="block h-0.5 w-3 bg-current" /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Spines ${done} of ${booked} done`}</p>
    </div>
  );
});
BookmenderSpinesRow.displayName = "BookmenderSpinesRow";

export { BookmenderSpinesRow };
