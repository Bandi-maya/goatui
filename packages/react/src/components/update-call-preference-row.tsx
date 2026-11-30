"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface UpdateCallPreferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  method?: string;
  detail?: string;
  call?: boolean;
  onCallChange?: (call: boolean) => void;
}

/** Update call preference row: how the owner wants updates, with a switch between a phone call and a text. */
export const UpdateCallPreferenceRow = React.forwardRef<HTMLDivElement, UpdateCallPreferenceRowProps>(function UpdateCallPreferenceRow(
  { className, method = "Update by phone call", detail = "Calls to 98765 43210 while they wait", call = true, onCallChange, ...props }, ref
) {
  const [on, setOn] = React.useState(call);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{method}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={method} onClick={() => { setOn(!on); onCallChange?.(!on); }} className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Call" : "Text"}</button>
    </div>
  );
});
