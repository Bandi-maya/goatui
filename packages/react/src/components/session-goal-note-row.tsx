"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** What you want from training, in your own words. */
export interface SessionGoalNoteRowProps extends React.HTMLAttributes<HTMLDivElement> {
  goal?: string;
  trainer?: string;
  setOn?: string;
}

export const SessionGoalNoteRow = React.forwardRef<HTMLDivElement, SessionGoalNoteRowProps>(
  function SessionGoalNoteRow(
    {
      className,
      goal = "Carry my granddaughter up the stairs without stopping, and touch my toes by spring.",
      trainer = "Marcus",
      setOn = "set at your first session in September",
      ...props
    },
    ref
  ) {
    const [editing, setEditing] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Your goal</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {setOn}
          </span>
        </div>
        <p className="mt-2 rounded-md bg-muted px-3 py-2 text-sm text-foreground">"{goal}"</p>
        <p className="mt-1 text-xs text-muted-foreground">{trainer} keeps this pinned at the top of your plan.</p>
        <button
          type="button"
          aria-pressed={editing}
          onClick={() => setEditing((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            editing ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {editing ? "Update requested" : "Ask to update it"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {editing
            ? "Requested. Talk it through with " + trainer + " at your next session and it changes there and then."
            : "Goals change as life changes; that is normal and expected."}
        </p>
      </div>
    );
  }
);

export default SessionGoalNoteRow;
