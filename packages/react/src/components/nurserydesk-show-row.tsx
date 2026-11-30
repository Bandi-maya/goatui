"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskShowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Show and tell turns in order. */
  turns: NurserydeskTurn[];
  /** Index of the turn happening now, or a number past the end when all are done. */
  current: number;
}

export interface NurserydeskTurn {
  id: string;
  /** Child as written. */
  label: string;
}

/** A show and tell queue row. One chip for each turn in order, solid when done, outlined and bold for the turn now and dashed for the turns still to come, and a line in words (Show and tell 2 of 4 done, now Ben, or Show and tell all 4 done). Turns are props from the desk, nothing is advised. */
const NurserydeskShowRow = React.forwardRef<HTMLDivElement, NurserydeskShowRowProps>(({ turns, current, className, ...props }, ref) => {
  const done = Math.max(0, Math.min(current, turns.length));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{turns.map((t, i) => (<li key={t.id} className={cn("inline-flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-0.5 text-xs font-bold", i < current ? "bg-foreground text-card" : i === current ? "bg-card text-foreground" : "border-dashed text-foreground")}>{i < current ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{t.label}{i === current ? " (now)" : ""}</li>))}</ol>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{done >= turns.length ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{done >= turns.length ? `Show and tell all ${turns.length} done` : `Show and tell ${done} of ${turns.length} done, now ${turns[done].label}`}</p>
    </div>
  );
});
NurserydeskShowRow.displayName = "NurserydeskShowRow";

export { NurserydeskShowRow };
