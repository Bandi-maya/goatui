"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SpinFaultState = "reported" | "seen" | "fixed";

export interface SpinFaultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Machine as written. */
  machine: string;
  /** Fault as written by the reporter. */
  fault: string;
  /** Reported, seen by staff or fixed. */
  state: SpinFaultState;
  /** Time reported as written. */
  reportedAt?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const STEPS: SpinFaultState[] = ["reported", "seen", "fixed"];
const WORD: Record<SpinFaultState, string> = { reported: "Reported", seen: "Seen by staff", fixed: "Fixed" };

/** A fault report row. The machine and the fault as written, three steps in order (Reported, Seen by staff, Fixed) with done ones ticked and the current one outlined, and a line in words with the report time. The state is a prop set by the shop, nothing is sent. */
const SpinFaultRow = React.forwardRef<HTMLDivElement, SpinFaultRowProps>(({ machine, fault, state, reportedAt, className, ...props }, ref) => {
  const at = STEPS.indexOf(state);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[state === "fixed" ? "success" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{machine}</p>
      <p className="text-xs text-muted-foreground">{fault}</p>
      <ol className="mt-2 flex flex-wrap gap-2">{STEPS.map((s, i) => <li key={s} className={cn("inline-flex items-center gap-1 rounded-md border-2 px-2 py-1 text-xs text-foreground", i === at ? "border-primary font-semibold" : i < at ? "border-border" : "border-dashed border-border text-muted-foreground")}>{i < at || state === "fixed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{WORD[s]}</li>)}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{WORD[state]}{reportedAt ? `, reported ${reportedAt}` : ""}</p>
    </div>
  );
});
SpinFaultRow.displayName = "SpinFaultRow";

export { SpinFaultRow };
