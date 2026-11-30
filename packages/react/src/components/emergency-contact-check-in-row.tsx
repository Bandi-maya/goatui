"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type CheckInState = "safe" | "waiting" | "no-reply";

export interface EmergencyContactCheckInRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  relation?: string;
  state?: CheckInState;
  lastHeard?: string;
  onAskAgain?: () => void;
}

const LABEL: Record<CheckInState, string> = { safe: "Safe", waiting: "Waiting", "no-reply": "No reply" };
const TONE: Record<CheckInState, string> = {
  safe: "border-success/40 bg-success/10 text-success",
  waiting: "border-warning/40 bg-warning/10 text-warning",
  "no-reply": "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Emergency contact check in row: whether a contact has said they are safe, with an ask again action. */
export const EmergencyContactCheckInRow = React.forwardRef<HTMLDivElement, EmergencyContactCheckInRowProps>(function EmergencyContactCheckInRow(
  { className, name = "Lakshmi Devi", relation = "Mother", state = "waiting", lastHeard = "Asked 20 min ago", onAskAgain, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name} <span className="text-xs font-normal text-muted-foreground">{relation}</span></p>
        <p className="break-words text-xs text-muted-foreground">{lastHeard}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
      {state === "safe" ? null : <button type="button" onClick={onAskAgain} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Ask again</button>}
    </div>
  );
});
