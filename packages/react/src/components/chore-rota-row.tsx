"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface ChoreRotaRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  chore?: string;
  assignee?: string;
  due?: string;
  initial?: boolean;
  onDoneChange?: (value: boolean) => void;
}

/** Chore rota row: a chore, who has it this week and when it is due, with a button to mark it done. */
export const ChoreRotaRow = React.forwardRef<HTMLDivElement, ChoreRotaRowProps>(function ChoreRotaRow(
  { className, chore = "Kitchen deep clean", assignee = "Priya this week", due = "Due Sunday 7 PM", initial = false, onDoneChange, ...props }, ref
) {
  const [on, setOn] = React.useState(initial);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{chore}</p>
        <p className="break-words text-xs text-muted-foreground">{assignee}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{due}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onDoneChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Done" : "Mark done"}</button>
    </div>
  );
});
