"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingAftercheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Aftercare check-ins in order with whether each is done. */
  checks: PiercingCheck[];
}

export interface PiercingCheck {
  id: string;
  /** Check-in as written, such as 6 weeks. */
  label: string;
  /** True when the check-in is done. */
  done: boolean;
}

/** An aftercare check-ins row. Round marks joined by a line, solid with a tick when done and an outline when not, each with its label and word, and a line in words (Aftercheck 2 of 3 done). States are props from the desk, nothing is advised. */
const PiercingAftercheckRow = React.forwardRef<HTMLDivElement, PiercingAftercheckRowProps>(({ checks, className, ...props }, ref) => {
  const n = checks.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="relative flex justify-between">
        <span className="absolute left-4 right-4 top-4 border-t-2 border-foreground" />
        {checks.map((c) => (<li key={c.id} className="relative flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground", c.done ? "bg-foreground text-background" : "bg-card")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{c.label}</span><span className="font-semibold">{c.done ? "done" : "waiting"}</span></li>))}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{checks.length === 0 ? "Aftercheck none listed" : `Aftercheck ${n} of ${checks.length} done`}</p>
    </div>
  );
});
PiercingAftercheckRow.displayName = "PiercingAftercheckRow";

export { PiercingAftercheckRow };
