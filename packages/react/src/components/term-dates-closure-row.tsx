"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TermDatesClosureRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  term?: string;
  dates?: string;
  closure?: string;
  closed?: boolean;
}

/** Term dates and closure row: term start and end dates with a closure note and whether the nursery is closed that week. */
export const TermDatesClosureRow = React.forwardRef<HTMLDivElement, TermDatesClosureRowProps>(function TermDatesClosureRow(
  { className, term = "Spring term", dates = "Mon 5 Jan to Fri 27 Mar", closure = "Half term closure, 16 to 20 Feb", closed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{term}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{dates}</p>
        <p className="break-words text-xs text-muted-foreground">{closure}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", closed ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-success/40 bg-success/10 text-success")}>{closed ? "Closed" : "Open"}</span>
    </div>
  );
});
