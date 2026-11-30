"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon, CheckIcon } from "../lib/icons";

/** How long since anyone from the family actually visited, with a nudge to close the gap. */
export interface VisitGapCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPlan"> {
  daysSince?: number;
  lastVisitor?: string;
  lastVisitLabel?: string;
  suggestionLabel?: string;
  onPlan?: () => void;
}

export const VisitGapCard = React.forwardRef<HTMLDivElement, VisitGapCardProps>(
  function VisitGapCard(
    {
      className,
      daysSince = 12,
      lastVisitor = "Ravi",
      lastVisitLabel = "last visit 17 Nov",
      suggestionLabel = "Sunday, 11 AM",
      onPlan,
      ...props
    },
    ref
  ) {
    const [planned, setPlanned] = React.useState(false);
    const tone =
      daysSince <= 7 ? "text-success" : daysSince <= 14 ? "text-warning" : "text-destructive";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-4">
          <p className={cn("text-4xl font-bold tabular-nums leading-none", tone)}>
            {daysSince}
          </p>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">days since a family visit</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {lastVisitor} was there, {lastVisitLabel}
            </p>
          </div>
        </div>
        {planned ? (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
            <CheckIcon className="h-3.5 w-3.5" /> Visit planned for {suggestionLabel}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlanned(true);
              onPlan?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            <CalendarIcon className="h-3.5 w-3.5" /> Plan a visit, {suggestionLabel} is free
          </button>
        )}
      </div>
    );
  }
);

export default VisitGapCard;
