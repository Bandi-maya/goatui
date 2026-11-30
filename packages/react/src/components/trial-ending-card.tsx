"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrialEndingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  daysLeft?: number;
  trialPlan?: string;
  endsLabel?: string;
  afterTrial?: string;
  onSelect?: (action: "keep" | "cancel") => void;
}

const TrialEndingCard = React.forwardRef<HTMLDivElement, TrialEndingCardProps>(
  (
    {
      className,
      daysLeft = 4,
      trialPlan = "Pro trial",
      endsLabel = "ends 3 Dec",
      afterTrial = "Then Rs 999/mo on Visa ····4242. Cancel any time before that and pay nothing.",
      onSelect,
      ...props
    },
    ref
  ) => {
    const urgent = daysLeft <= 5;
    return (
      <div
        ref={ref}
        role="status"
        className={cn(
          "w-full max-w-full rounded-md border bg-card p-3 sm:p-5",
          urgent ? "border-warning/50" : "border-border",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-md",
              urgent ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
            )}
          >
            <span className="font-serif text-lg leading-none tabular-nums">{daysLeft}</span>
            <span className="text-[9px] uppercase tracking-wide">days</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-lg text-foreground">
              {trialPlan} {endsLabel}
            </span>
            <span className="block text-xs text-muted-foreground">{afterTrial}</span>
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => onSelect?.("cancel")}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            Cancel trial
          </button>
          <button
            type="button"
            onClick={() => onSelect?.("keep")}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Keep the plan
          </button>
        </div>
      </div>
    );
  }
);
TrialEndingCard.displayName = "TrialEndingCard";

export { TrialEndingCard };
