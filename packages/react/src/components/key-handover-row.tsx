"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface KeyHandoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  method?: string;
  detail?: string;
  done?: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Key handover row: how the car key reaches the mechanic, with a handed over toggle. */
export const KeyHandoverRow = React.forwardRef<HTMLDivElement, KeyHandoverRowProps>(function KeyHandoverRow(
  { className, method = "Key left with reception", detail = "Orion Business Park, ask for Meena at the front desk", done = false, onDoneChange, ...props }, ref
) {
  const [on, setOn] = React.useState(done);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{method}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onDoneChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Handed over" : "Mark handed over"}</button>
    </div>
  );
});
