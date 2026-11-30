"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Get paired with a member at your level. */
export interface TrainingPartnerMatchRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onMatch"> {
  how?: string;
  optNote?: string;
  onMatch?: () => void;
}

export const TrainingPartnerMatchRow = React.forwardRef<HTMLDivElement, TrainingPartnerMatchRowProps>(
  function TrainingPartnerMatchRow(
    {
      className,
      how = "We pair people by goals and schedule, never by numbers on a screen.",
      optNote = "Only first names are shared, and only once both sides say yes.",
      onMatch,
      ...props
    },
    ref
  ) {
    const [joined, setJoined] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Training partner match</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              joined ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {joined ? "On the list" : "Free for members"}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">{how}</p>
        <p className="mt-1 text-xs text-muted-foreground">{optNote}</p>
        {!joined && (
          <button
            type="button"
            onClick={() => {
              setJoined(true);
              onMatch?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Join the match list
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {joined
            ? "You are on the list. Matches usually land within a fortnight."
            : "Many members say a partner is what keeps them coming."}
        </p>
      </div>
    );
  }
);

export default TrainingPartnerMatchRow;
