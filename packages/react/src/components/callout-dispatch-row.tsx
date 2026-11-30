"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CalloutPriority = "emergency" | "standard";
export type DispatchStatus = "new" | "dispatched" | "onsite" | "done";

export interface CalloutDispatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Job reference. */
  job: string;
  /** Short issue text, for example Locked out, front door. */
  issue: string;
  /** Address text. */
  address: string;
  /** Priority, set by the parent. */
  priority: CalloutPriority;
  /** Dispatch status. */
  status: DispatchStatus;
  /** Called when Dispatch is pressed. Shows only while new. */
  onDispatch?: () => void;
}

const ST: Record<DispatchStatus, string> = { new: "New, not dispatched", dispatched: "Dispatched", onsite: "Technician on site", done: "Job done" };

/** An emergency callout dispatch row. Job reference with the priority in words (Emergency, Standard), the issue and address, the status in words (New, not dispatched, Dispatched, Technician on site, Job done) with a frame from the destructive, primary, success and plain tokens, and a Dispatch button while new. */
const CalloutDispatchRow = React.forwardRef<HTMLDivElement, CalloutDispatchRowProps>(({ job, issue, address, priority, status, onDispatch, className, ...props }, ref) => {
  const frame = status === "done" ? "border-success" : status === "new" ? (priority === "emergency" ? "border-destructive" : "border-warning") : "border-primary";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", frame, className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="text-xs text-muted-foreground"><span className="font-mono">{job}</span>, <span className="font-semibold text-foreground">{priority === "emergency" ? "Emergency" : "Standard"}</span></p>
        <p className="break-words text-sm font-semibold text-foreground">{issue}</p>
        <p className="text-xs text-muted-foreground">{address}</p>
        <p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{status === "done" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{ST[status]}</p>
      </div>
      {status === "new" && onDispatch && <button type="button" onClick={onDispatch} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Dispatch</button>}
    </div>
  );
});
CalloutDispatchRow.displayName = "CalloutDispatchRow";

export { CalloutDispatchRow };
