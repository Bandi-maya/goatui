"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarClaimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Claim steps in order, for example Sent, Received, Assessed, Paid. */
  steps: string[];
  /** Index of the current step. */
  stepIndex: number;
  /** Amount claimed. */
  amount: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An insurance claim row. The steps in order, each marked done with a tick, current with a solid outline or still to come, the amount claimed, and a line in words (Claim at Assessed, step 3 of 4). The steps and the current one are props from the insurer, nothing is sent or chased. */
const MolarClaimRow = React.forwardRef<HTMLDivElement, MolarClaimRowProps>(({ steps, stepIndex, amount, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <p className="text-sm font-semibold text-foreground">Claim of {money(amount, currency)}</p>
    <ol className="mt-2 flex flex-wrap gap-2">
      {steps.map((s, i) => (
        <li key={s} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs text-foreground", i === stepIndex ? "border-primary font-semibold" : i < stepIndex ? "border-border" : "border-dashed border-border text-muted-foreground")}>{i < stepIndex ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s}<span className="sr-only">{i < stepIndex ? ", done" : i === stepIndex ? ", current" : ", to come"}</span></li>
      ))}
    </ol>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">Claim at {steps[stepIndex] ?? "start"}, step {Math.min(stepIndex + 1, steps.length)} of {steps.length}</p>
  </div>
));
MolarClaimRow.displayName = "MolarClaimRow";

export { MolarClaimRow };
