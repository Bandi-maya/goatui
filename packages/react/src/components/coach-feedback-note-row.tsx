"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A coach's note to a parent, with a read receipt. */
export interface CoachFeedbackNoteRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRead"> {
  player?: string;
  coach?: string;
  note?: string;
  sentAt?: string;
  onRead?: () => void;
}

export const CoachFeedbackNoteRow = React.forwardRef<HTMLDivElement, CoachFeedbackNoteRowProps>(
  function CoachFeedbackNoteRow(
    {
      className,
      player = "Aarav B.",
      coach = "Coach Priya",
      note = "Aarav stayed after practice to help the under-9s with passing. His first touch has come on hugely this term.",
      sentAt = "Tue 4:30 PM",
      onRead,
      ...props
    },
    ref
  ) {
    const [read, setRead] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24_40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Coach feedback</p>
          <span className="text-xs tabular-nums text-muted-foreground">{sentAt}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {coach} on {player}
        </p>
        <blockquote className="mt-2 rounded-md border-l-2 border-primary bg-muted px-3 py-2 text-sm text-foreground">
          {note}
        </blockquote>
        {!read && (
          <button
            type="button"
            onClick={() => {
              setRead(true);
              onRead?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Mark as read
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {read ? `Read. ${coach} can see you have read this note.` : "Unread. The coach is told once you have read it."}
        </p>
      </div>
    );
  }
);

export default CoachFeedbackNoteRow;
