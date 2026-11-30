"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type VerifyResult = "done" | "pending" | "skipped";
export interface VerifyStep {
  label: string;
  result: VerifyResult;
}

export interface LockoutVerificationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Job reference. */
  job: string;
  /** Verification steps with their result, set by the parent. */
  steps: VerifyStep[];
  /** Called when Confirm verification is pressed. Enabled once no step is pending. */
  onConfirm?: () => void;
}

const VR: Record<VerifyResult, string> = { done: "Done", pending: "Not done", skipped: "Skipped" };

/** A lockout verification step row. The job, each step with its result in words (Done, Not done, Skipped) and a mark, a summary (2 of 4 steps done), and a Confirm verification button that is disabled while a step is pending. Steps come from the parent. */
const LockoutVerificationRow = React.forwardRef<HTMLDivElement, LockoutVerificationRowProps>(({ job, steps, onConfirm, className, ...props }, ref) => {
  const done = steps.filter((s) => s.result === "done").length, open = steps.some((s) => s.result === "pending");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", !open && steps.length > 0 ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="font-mono text-sm font-semibold text-foreground">{job}</p><p role="status" className="text-xs font-semibold text-foreground">{done} of {steps.length} steps done</p></div>
      <ol className="mt-1.5 flex flex-col gap-1">
        {steps.map((s, i) => (
          <li key={`${s.label}-${i}`} className="flex items-center gap-2 text-xs text-foreground">
            <span aria-hidden className="flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 border-foreground">{s.result === "done" && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{s.result === "skipped" && <span className="text-xs leading-none">-</span>}</span>
            <span className="flex-1 break-words">{s.label}</span><span className="font-semibold">{VR[s.result]}</span>
          </li>
        ))}
      </ol>
      {onConfirm && <button type="button" disabled={open} onClick={onConfirm} className="mt-2 min-h-10 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Confirm verification</button>}
    </div>
  );
});
LockoutVerificationRow.displayName = "LockoutVerificationRow";

export { LockoutVerificationRow };
