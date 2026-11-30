"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { XSmallIcon } from "../lib/select-shared";

export interface RecurrenceChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange"> {
  /** Human summary, e.g. "Every 2 weeks on Tue". */
  summary?: string;
  /** Until boundary, e.g. "until 30 Sep" or "12 times". */
  until?: string;
  onEdit?: () => void;
  onClear?: () => void;
}

/** Recurring rule summary chip with edit and clear. */
export const RecurrenceChip = React.forwardRef<HTMLSpanElement, RecurrenceChipProps>(function RecurrenceChip(
  { className, summary = "Every 2 weeks on Tue", until = "until 30 Sep", onEdit, onClear, ...props }, ref
) {
  const body = (
    <>
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 3-6.7" strokeLinecap="round" />
        <path d="M3 4v5h5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="truncate text-xs font-medium text-foreground">
        {summary}
        {until ? <span className="font-normal text-muted-foreground"> · {until}</span> : null}
      </span>
    </>
  );
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-card py-1 pl-2.5 pr-1.5", className)} {...props}>
      {onEdit ? (
        <button type="button" onClick={onEdit} className={cn("flex min-w-0 items-center gap-1.5 rounded-full", FOCUS_RING)} aria-label={`Edit recurrence: ${summary}`}>
          {body}
        </button>
      ) : (
        body
      )}
      {onClear && (
        <button type="button" aria-label="Clear recurrence" onClick={onClear} className={cn("flex size-4.5 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          <XSmallIcon size={10} />
        </button>
      )}
    </span>
  );
});
