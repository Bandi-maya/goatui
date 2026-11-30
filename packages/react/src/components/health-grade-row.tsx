"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The inspection grade goes in the window; know when the next visit is due. */
export interface HealthGradeRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAcknowledge"> {
  grade?: string;
  inspectedLabel?: string;
  nextLabel?: string;
  onAcknowledge?: () => void;
}

export const HealthGradeRow = React.forwardRef<HTMLDivElement, HealthGradeRowProps>(
  function HealthGradeRow(
    {
      className,
      grade = "A",
      inspectedLabel = "Inspected Oct 12",
      nextLabel = "Next visit due around April",
      onAcknowledge,
      ...props
    },
    ref
  ) {
    const [acked, setAcked] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-success/10 text-lg font-bold text-success">
            {grade}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">Health inspection</p>
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              {inspectedLabel}. {nextLabel}.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setAcked(true);
            onAcknowledge?.();
          }}
          disabled={acked}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {acked ? "Noted" : "Note the next visit"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {acked
            ? "A reminder goes on the calendar a week before."
            : "The grade card stays in the serving window."}
        </p>
      </div>
    );
  }
);

export default HealthGradeRow;
