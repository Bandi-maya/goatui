"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionGroundworkRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pitch and ground preparation steps. */
  steps: CricketpavilionStep[];
}

export interface CricketpavilionStep {
  id: string;
  /** Step as written. */
  label: string;
  /** Whether the step is done. */
  done: boolean;
}

/** A ground preparation row. A checklist line for each step with a box, ticked and solid when done and empty when not, and a line in words (Groundwork 2 of 4 steps done, or Groundwork all 4 steps done). States are props from the desk, nothing is advised. */
const CricketpavilionGroundworkRow = React.forwardRef<HTMLDivElement, CricketpavilionGroundworkRowProps>(({ steps, className, ...props }, ref) => {
  const n = steps.filter((s) => s.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{steps.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className={cn("inline-flex h-5 w-5 items-center justify-center rounded-md border-2 border-foreground", s.done ? "bg-foreground text-card" : "")}>{s.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n >= steps.length && steps.length > 0 ? `Groundwork all ${steps.length} steps done` : `Groundwork ${n} of ${steps.length} steps done`}</p>
    </div>
  );
});
CricketpavilionGroundworkRow.displayName = "CricketpavilionGroundworkRow";

export { CricketpavilionGroundworkRow };
