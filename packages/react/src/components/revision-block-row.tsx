"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RevisionBlockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  startTime?: string;
  subject?: string;
  topic?: string;
  durationMinutes?: number;
  done?: boolean;
  onToggle?: (done: boolean) => void;
}

const SUBJECT_TONES = ["bg-primary/10 text-primary", "bg-success/10 text-success", "bg-warning/10 text-warning", "bg-destructive/10 text-destructive"] as const;

/** Revision block row: one timetable block with subject, topic and duration. */
export const RevisionBlockRow = React.forwardRef<HTMLDivElement, RevisionBlockRowProps>(function RevisionBlockRow(
  {
    className,
    startTime = "16:30",
    subject = "Physics",
    topic = "Rotational mechanics, past paper Q4-Q7",
    durationMinutes = 50,
    done = false,
    onToggle,
    ...props
  },
  ref
) {
  const tone = SUBJECT_TONES[subject.length % SUBJECT_TONES.length];
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-11 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{startTime}</span>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", tone)}>{subject}</span>
      <p className={cn("min-w-0 flex-1 break-words text-sm", done ? "text-muted-foreground line-through" : "font-medium text-foreground")}>{topic}</p>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{durationMinutes} min</span>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={`Mark ${subject} block done`}
        onClick={() => onToggle?.(!done)}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out motion-reduce:transition-none",
          done ? "border-success bg-success text-success-foreground" : "border-border bg-background",
          FOCUS_RING
        )}
      >
        {done && (
          <svg viewBox="0 0 10 8" className="size-3" fill="none" aria-hidden="true">
            <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    </div>
  );
});
