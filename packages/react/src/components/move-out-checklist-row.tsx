"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MoveOutChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  task?: string;
  due?: string;
  done?: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Move out checklist row: a task before moving out, with its due date and a done toggle. */
export const MoveOutChecklistRow = React.forwardRef<HTMLDivElement, MoveOutChecklistRowProps>(function MoveOutChecklistRow(
  { className, task = "Return all key fobs and the parking tag to the front desk", due = "By 28 Feb", done = false, onDoneChange, ...props }, ref
) {
  const [on, setOn] = React.useState(done);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", on ? "text-muted-foreground line-through" : "text-foreground")}>{task}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{due}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onDoneChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Done" : "Mark done"}</button>
    </div>
  );
});
