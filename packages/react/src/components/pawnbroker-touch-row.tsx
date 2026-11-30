"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerTouchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bench checks in the order they are run. */
  checks: PawnbrokerTouch[];
}

export interface PawnbrokerTouch {
  id: string;
  /** Check as written. */
  label: string;
  /** True when the check is done. */
  done: boolean;
}

/** A bench checks row. A step for each check joined by right chevrons, solid with a tick when done and an outline when not, and a line in words (Touch 3 of 5 bench checks done). States are props from the desk, nothing is advised. */
const PawnbrokerTouchRow = React.forwardRef<HTMLDivElement, PawnbrokerTouchRowProps>(({ checks, className, ...props }, ref) => {
  const n = checks.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap items-center gap-1">{checks.map((c, i) => (<li key={c.id} className="flex items-center gap-1 text-xs font-bold"><span className={cn("flex items-center gap-1 rounded-md border-2 border-foreground px-1.5 py-1", c.done ? "bg-foreground text-background" : "bg-card text-foreground")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{c.label}</span>{i < checks.length - 1 ? <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg> : null}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{checks.length === 0 ? "Touch none listed" : `Touch ${n} of ${checks.length} bench checks done`}</p>
    </div>
  );
});
PawnbrokerTouchRow.displayName = "PawnbrokerTouchRow";

export { PawnbrokerTouchRow };
