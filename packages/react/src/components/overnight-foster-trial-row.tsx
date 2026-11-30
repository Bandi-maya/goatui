"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A sleepover weekend tells you more than a meet-and-greet. */
export interface OvernightFosterTrialRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReport"> {
  petName?: string;
  windowLabel?: string;
  onReport?: () => void;
}

export const OvernightFosterTrialRow = React.forwardRef<HTMLDivElement, OvernightFosterTrialRowProps>(
  function OvernightFosterTrialRow(
    {
      className,
      petName = "Sample Dog",
      windowLabel = "out Friday 6 PM, back Monday 10 AM",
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
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Sleepover trial, {petName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              reported ? "bg-success/15 text-success" : "bg-primary/10 text-primary"
            )}
          >
            {reported ? "Reported" : "Out on trial"}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{windowLabel}.</p>
        {!reported && (
          <button
            type="button"
            onClick={() => {
              setReported(true);
              onReport?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Log the trial report
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {reported
            ? "Report logged: slept through, no accidents."
            : "Ask how the nights went before you approve."}
        </p>
      </div>
    );
  }
);

export default OvernightFosterTrialRow;
