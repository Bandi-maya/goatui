"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type HangarExamState = "requested" | "confirmed" | "held" | "cancelled";

export interface HangarExamRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Test as written, for example Practical test. */
  test: string;
  /** Examiner as written. */
  examiner: string;
  /** Date and time as written. */
  when: string;
  /** Requested, confirmed, held or cancelled, set by the examiner. */
  state: HangarExamState;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const STEPS: { id: HangarExamState; label: string }[] = [{ id: "requested", label: "Requested" }, { id: "confirmed", label: "Confirmed" }, { id: "held", label: "Held" }];

/** A practical test booking row. The test, examiner and date, three steps (Requested, Confirmed, Held) drawn as a strip with the reached ones solid and the current one outlined, and a line in words. A cancelled test shows Cancelled with a cross and a destructive frame. The state is set by the examiner, nothing is booked here. */
const HangarExamRow = React.forwardRef<HTMLDivElement, HangarExamRowProps>(({ test, examiner, when, state, className, ...props }, ref) => {
  const at = STEPS.findIndex((s) => s.id === state);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[state === "cancelled" ? "destructive" : state === "held" ? "success" : "plain"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{test}</p>
      <p className="text-xs text-muted-foreground">{examiner}, {when}</p>
      <ol aria-hidden className="mt-2 flex gap-1">{STEPS.map((s, i) => <li key={s.id} className={cn("flex-1 rounded-md border-2 px-1 py-1 text-center text-[10px] leading-tight", state === "cancelled" ? "border-dashed border-border text-muted-foreground" : i < at ? "border-foreground bg-foreground text-background" : i === at ? "border-primary font-semibold text-foreground" : "border-dashed border-border text-muted-foreground")}>{s.label}</li>)}</ol>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "cancelled" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : state === "held" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{state === "requested" ? "Waiting for the examiner" : state === "confirmed" ? "Confirmed for " + when : state === "held" ? "Test held" : "Cancelled"}</p>
    </div>
  );
});
HangarExamRow.displayName = "HangarExamRow";

export { HangarExamRow };
