"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface ArrivalCheckinCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCheckin"> {
  bookingLabel?: string;
  earlyNote?: string;
  onCheckin?: () => void;
}

const ArrivalCheckinCard = React.forwardRef<HTMLDivElement, ArrivalCheckinCardProps>(
  (
    {
      className,
      bookingLabel = "Signature haircut at 2:30 PM",
      earlyNote = "Arrived early? Checking in lets the team know you're here.",
      onCheckin,
      ...props
    },
    ref
  ) => {
    const [checkedIn, setCheckedIn] = React.useState(false);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border bg-card p-3 sm:p-4",
          checkedIn ? "border-success/50" : "border-border",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {checkedIn ? (
          <div role="status" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success/10">
              <CheckIcon className="h-4 w-4 text-success" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-medium text-foreground">You're checked in</span>
              <span className="block text-[11px] text-muted-foreground">
                Arjun knows you're here - take a seat.
              </span>
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-foreground">{bookingLabel}</span>
              <span className="block text-[11px] text-muted-foreground">{earlyNote}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setCheckedIn(true);
                onCheckin?.();
              }}
              className="shrink-0 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              I'm here
            </button>
          </div>
        )}
      </div>
    );
  }
);
ArrivalCheckinCard.displayName = "ArrivalCheckinCard";

export { ArrivalCheckinCard };
