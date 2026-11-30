"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Going home with a friend today: both families confirm before the bell. */
export interface PlaydateHandoffRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onConfirm"> {
  friendName?: string;
  familyName?: string;
  dateLabel?: string;
  onConfirm?: () => void;
}

export const PlaydateHandoffRow = React.forwardRef<HTMLDivElement, PlaydateHandoffRowProps>(
  function PlaydateHandoffRow(
    {
      className,
      friendName = "Sample Friend",
      familyName = "the Sample Family",
      dateLabel = "today after school",
      onConfirm,
      ...props
    },
    ref
  ) {
    const [youConfirmed, setYouConfirmed] = React.useState(false);
    const otherConfirmed = true; // the other family already said yes
    const both = youConfirmed && otherConfirmed;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">
          Home with {friendName} {dateLabel}
        </p>
        <ul className="mt-2 space-y-1.5 text-xs">
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">You</span>
            <span className={youConfirmed ? "text-success" : "text-muted-foreground"}>
              {youConfirmed ? "Confirmed" : "Waiting on you"}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-muted-foreground">{familyName}</span>
            <span className="text-success">Confirmed</span>
          </li>
        </ul>
        <button
          type="button"
          onClick={() => {
            setYouConfirmed(true);
            onConfirm?.();
          }}
          disabled={youConfirmed}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {youConfirmed ? "Confirmed" : "Confirm the handoff"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {both
            ? "Both families confirmed; the teacher has the note."
            : "School only releases once both families say yes."}
        </p>
      </div>
    );
  }
);

export default PlaydateHandoffRow;
