"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskStepsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Handover steps in order. */
  steps: NurserydeskStep[];
}

export interface NurserydeskStep {
  id: string;
  /** Step as written. */
  label: string;
  /** Whether the step is done. */
  done: boolean;
}

/** A handover steps row. Numbered round chips joined by lines, filled when done and dashed when not yet, with the step names under them, and a line in words (2 of 4 handover steps done, or All 4 handover steps done). States are props from the desk, nothing is advised. */
const NurserydeskStepsRow = React.forwardRef<HTMLDivElement, NurserydeskStepsRowProps>(({ steps, className, ...props }, ref) => {
  const n = steps.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex items-start">{steps.map((c, i) => (<li key={c.id} className="flex flex-1 flex-col items-center gap-1 text-center text-xs font-semibold text-foreground"><span className="flex w-full items-center">{i > 0 ? <span className="h-0.5 flex-1 bg-foreground" /> : <span className="flex-1" />}<span className={cn("inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground text-xs font-bold", c.done ? "bg-foreground text-card" : "border-dashed")}>{i + 1}</span>{i < steps.length - 1 ? <span className="h-0.5 flex-1 bg-foreground" /> : <span className="flex-1" />}</span><span>{c.label}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === steps.length ? `All ${steps.length} handover ${steps.length === 1 ? "step" : "steps"} done` : `${n} of ${steps.length} handover ${steps.length === 1 ? "step" : "steps"} done`}</p>
    </div>
  );
});
NurserydeskStepsRow.displayName = "NurserydeskStepsRow";

export { NurserydeskStepsRow };
