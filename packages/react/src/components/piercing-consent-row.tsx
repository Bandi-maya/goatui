"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingConsentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Consent steps with whether each is signed. */
  steps: PiercingStep[];
}

export interface PiercingStep {
  id: string;
  /** Step as written. */
  label: string;
  /** True when the step is signed. */
  signed: boolean;
}

/** A consent steps row. A line for each step with a signature rule, a tick and the word signed or an empty box and the word waiting, and a line in words (Consent 3 of 4 signed). States are props from the desk, display only, nothing is advised. */
const PiercingConsentRow = React.forwardRef<HTMLDivElement, PiercingConsentRowProps>(({ steps, className, ...props }, ref) => {
  const n = steps.filter((s) => s.signed).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{steps.map((s) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", s.signed ? "bg-foreground text-background" : "bg-card")}>{s.signed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span>{s.label}</span><span className="mx-1 flex-1 border-b-2 border-foreground" /><span className="font-semibold">{s.signed ? "signed" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{steps.length === 0 ? "Consent none listed" : `Consent ${n} of ${steps.length} signed`}</p>
    </div>
  );
});
PiercingConsentRow.displayName = "PiercingConsentRow";

export { PiercingConsentRow };
