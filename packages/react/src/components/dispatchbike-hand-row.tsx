"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeHandRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Index of the current step, from 0. */
  step: number;
  /** Step names in order. Defaults to Picked up, On the way, Handed over. */
  steps?: string[];
}

const DEFAULT = ["Picked up", "On the way", "Handed over"];

/** A handoff steps row. Step cells joined by chevrons, the finished ones with a tick, the current one outlined with the primary token, and a line in words (Step 2 of 3, On the way, or Handed over). Steps are props from the desk, nothing is confirmed. */
const DispatchbikeHandRow = React.forwardRef<HTMLDivElement, DispatchbikeHandRowProps>(({ step, steps = DEFAULT, className, ...props }, ref) => {
  const s = Math.min(Math.max(step, 0), steps.length - 1);
  const last = s === steps.length - 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1">{steps.map((n, i) => (
        <React.Fragment key={n}>
          <span className={cn("flex min-h-8 flex-1 items-center justify-center gap-1 rounded-md border-2 px-1 text-xs font-semibold text-foreground", i === s ? "border-primary" : "border-border", i > s && "border-dashed")}>{i < s ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{n}</span>
          {i < steps.length - 1 ? <svg viewBox="0 0 20 20" className="h-3 w-3 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg> : null}
        </React.Fragment>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{last ? steps[s] : `Step ${s + 1} of ${steps.length}, ${steps[s]}`}</p>
    </div>
  );
});
DispatchbikeHandRow.displayName = "DispatchbikeHandRow";

export { DispatchbikeHandRow };
