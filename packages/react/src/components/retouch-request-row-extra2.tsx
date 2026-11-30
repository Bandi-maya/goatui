"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RetouchRequestRowPropsExtra2 extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  frame?: string;
  request?: string;
  done?: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Retouch request row: a frame, the edit the client asked for, and a done toggle. */
export const RetouchRequestRowExtra2 = React.forwardRef<HTMLDivElement, RetouchRequestRowPropsExtra2>(function RetouchRequestRowExtra2(
  { className, frame = "Frame 0482", request = "Remove the stray cable behind the left shoulder", done = false, onDoneChange, ...props }, ref
) {
  const [on, setOn] = React.useState(done);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tabular-nums text-primary">{frame}</p>
        <p className={cn("break-words text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{request}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onDoneChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Done" : "Mark done"}</button>
    </div>
  );
});
