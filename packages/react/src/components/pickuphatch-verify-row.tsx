"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchVerifyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Steps at the hatch. */
  steps: PickuphatchStep[];
}

export interface PickuphatchStep {
  id: string;
  /** Step as written. */
  label: string;
  /** Whether the step is done. */
  done: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A hatch steps row. One line per step with a tick when done and a ring when not yet, and a line in words (2 of 3 steps done, or All 3 steps done). States are props from the hatch, nothing is advised. */
const PickuphatchVerifyRow = React.forwardRef<HTMLDivElement, PickuphatchVerifyRowProps>(({ steps, className, ...props }, ref) => {
  const n = steps.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex flex-col gap-1">{steps.map((c, i) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.done ? "border-foreground" : "border-dashed border-border")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${i + 1}. ${c.label}, ${c.done ? "done" : "not done"}`}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === steps.length ? `All ${plural(steps.length, "step")} done` : `${n} of ${plural(steps.length, "step")} done`}</p>
    </div>
  );
});
PickuphatchVerifyRow.displayName = "PickuphatchVerifyRow";

export { PickuphatchVerifyRow };
