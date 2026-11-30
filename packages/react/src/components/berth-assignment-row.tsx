"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Your berth for the season: number, length, power. */
export interface BerthAssignmentRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAccept"> {
  berthLabel?: string;
  lengthLabel?: string;
  powerLabel?: string;
  boatName?: string;
  onAccept?: () => void;
}

export const BerthAssignmentRow = React.forwardRef<HTMLDivElement, BerthAssignmentRowProps>(
  function BerthAssignmentRow(
    {
      className,
      berthLabel = "Berth B-14",
      lengthLabel = "up to 12 m",
      powerLabel = "30 A shore power",
      boatName = "Sample Boat",
      onAccept,
      ...props
    },
    ref
  ) {
    const [accepted, setAccepted] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{berthLabel}</p>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-xs",
              accepted ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {accepted ? "Accepted" : "Offered"}
          </span>
        </div>
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">
          {lengthLabel}, {powerLabel}, for {boatName}.
        </p>
        <button
          type="button"
          onClick={() => {
            setAccepted(true);
            onAccept?.();
          }}
          disabled={accepted}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {accepted ? "Berth accepted" : "Accept this berth"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {accepted
            ? "The office marks it occupied; your card opens the gate."
            : "The offer lapses if you sit on it a week."}
        </p>
      </div>
    );
  }
);

export default BerthAssignmentRow;
