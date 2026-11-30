"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ClosingCleanChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  task?: string;
  done?: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** Closing clean checklist row: an end of day cleaning task with a done toggle. */
export const ClosingCleanChecklistRow = React.forwardRef<HTMLDivElement, ClosingCleanChecklistRowProps>(function ClosingCleanChecklistRow(
  { className, task = "Backflush the group heads and purge the steam wand", done = false, onDoneChange, ...props }, ref
) {
  const [on, setOn] = React.useState(done);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <p className={cn("min-w-0 flex-1 break-words text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{task}</p>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onDoneChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Done" : "Mark done"}</button>
    </div>
  );
});
