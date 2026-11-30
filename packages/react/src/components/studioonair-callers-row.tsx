"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairCallersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Callers on hold, first in line first. */
  callers: StudioonairCaller[];
}

export interface StudioonairCaller {
  id: string;
  /** Caller as written. */
  label: string;
}

/** A phone-in callers row. A numbered line for each caller on hold, the next one solid, and a line in words (Callers 3 on hold, next Ravi, or Callers none on hold). Callers are props from the desk, nothing is advised. */
const StudioonairCallersRow = React.forwardRef<HTMLDivElement, StudioonairCallersRowProps>(({ callers, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol aria-hidden className="flex flex-col gap-1">{callers.map((c, i) => (<li key={c.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold", i === 0 ? "border-foreground bg-foreground text-card" : "border-dashed border-border text-foreground")}><span className="w-4 tabular-nums">{i + 1}</span><span className="flex-1">{c.label}</span>{i === 0 ? <span>next</span> : null}</li>))}</ol>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{callers.length === 0 ? "Callers none on hold" : `Callers ${callers.length} on hold, next ${callers[0].label}`}</p>
  </div>
));
StudioonairCallersRow.displayName = "StudioonairCallersRow";

export { StudioonairCallersRow };
