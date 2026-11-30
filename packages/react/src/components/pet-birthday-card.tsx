"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Upcoming pet birthday with the age they're turning. */
export interface PetBirthdayCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPlan"> {
  petName?: string;
  turnsAge?: number;
  dateLabel?: string;
  daysAway?: number;
  onPlan?: () => void;
}

export const PetBirthdayCard = React.forwardRef<HTMLDivElement, PetBirthdayCardProps>(
  function PetBirthdayCard(
    {
      className,
      petName = "Milo",
      turnsAge = 3,
      dateLabel = "14 Dec",
      daysAway = 15,
      onPlan,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className="inline-flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-md bg-primary/10 text-primary"
          aria-hidden="true"
        >
          <span className="text-sm font-bold leading-none tabular-nums">{daysAway}</span>
          <span className="text-[8px] uppercase tracking-wide">days</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">
            {petName} turns {turnsAge} on {dateLabel}
          </p>
          <p className="text-xs text-muted-foreground">Time to plan something special</p>
        </div>
        <button
          type="button"
          onClick={onPlan}
          className="shrink-0 rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
        >
          Plan a treat
        </button>
      </div>
    );
  }
);

export default PetBirthdayCard;
