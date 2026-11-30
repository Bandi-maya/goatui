"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The night patrol walks the pontoons; see when they last passed. */
export interface MarinaPatrolLogRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReport"> {
  lastRoundLabel?: string;
  patrolPhoneLabel?: string;
  onReport?: () => void;
}

export const MarinaPatrolLogRow = React.forwardRef<HTMLDivElement, MarinaPatrolLogRowProps>(
  function MarinaPatrolLogRow(
    {
      className,
      lastRoundLabel = "last round 1:30 AM, all quiet",
      patrolPhoneLabel = "+91 98000 77889",
      onReport,
      ...props
    },
    ref
  ) {
    const [reported, setReported] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Night patrol</p>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{lastRoundLabel}.</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Anything odd on your pontoon? The patrol answers {patrolPhoneLabel}.
        </p>
        <button
          type="button"
          onClick={() => {
            setReported(true);
            onReport?.();
          }}
          disabled={reported}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {reported ? "Reported" : "Report something odd"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reported
            ? "The patrol has it and swings by on the next round."
            : "A loose line at 2 AM is worth the call."}
        </p>
      </div>
    );
  }
);

export default MarinaPatrolLogRow;
