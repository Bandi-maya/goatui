"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ConductorCueNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  bar?: string;
  note?: string;
  resolved?: boolean;
  onResolvedChange?: (resolved: boolean) => void;
}

/** Conductor cue note row: a marking at a bar number, the note given, and a resolved toggle. */
export const ConductorCueNoteRow = React.forwardRef<HTMLDivElement, ConductorCueNoteRowProps>(function ConductorCueNoteRow(
  { className, bar = "Bar 24", note = "Sopranos, hold the final note a full beat longer and watch for the cut off", resolved = false, onResolvedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(resolved);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tabular-nums text-primary">{bar}</p>
        <p className={cn("break-words text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{note}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onResolvedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Resolved" : "Resolve"}</button>
    </div>
  );
});
