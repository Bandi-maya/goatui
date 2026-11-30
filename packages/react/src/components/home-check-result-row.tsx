"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** The pre-approval home visit: fence, space, hazards. */
export interface HomeCheckResultRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApprove"> {
  visitLabel?: string;
  fenceLabel?: string;
  onApprove?: () => void;
}

export const HomeCheckResultRow = React.forwardRef<HTMLDivElement, HomeCheckResultRowProps>(
  function HomeCheckResultRow(
    {
      className,
      visitLabel = "visited Tuesday",
      fenceLabel = "fenced yard, no hazards seen",
      onApprove,
      ...props
    },
    ref
  ) {
    const [approved, setApproved] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Home check</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              approved ? "bg-success/15 text-success" : "bg-warning/15 text-warning"
            )}
          >
            {approved ? "Approved" : "Awaiting decision"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{visitLabel}: {fenceLabel}.</p>
        {!approved && (
          <button
            type="button"
            onClick={() => {
              setApproved(true);
              onApprove?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Approve the home
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {approved
            ? "Approved. The application moves to the final step."
            : "Approve or note what needs fixing first."}
        </p>
      </div>
    );
  }
);

export default HomeCheckResultRow;
