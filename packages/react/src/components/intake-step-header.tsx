"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowLeftIcon } from "../lib/icons";

export interface IntakeStepHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBack"> {
  step?: number;
  totalSteps?: number;
  title?: string;
  serviceLabel?: string;
  onBack?: () => void;
}

const IntakeStepHeader = React.forwardRef<HTMLDivElement, IntakeStepHeaderProps>(
  (
    {
      className,
      step = 2,
      totalSteps = 4,
      title = "A few details first",
      serviceLabel = "Signature haircut - Fri 4 Dec, 2:30 PM",
      onBack,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        {step > 1 ? (
          <button
            type="button"
            aria-label="Back to the previous step"
            onClick={onBack}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
        ) : null}
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Step {step} of {totalSteps}
          </span>
          <span className="block font-serif text-lg text-foreground">{title}</span>
        </span>
      </div>
      <div className="mt-2 flex gap-1" aria-hidden>
        {Array.from({ length: totalSteps }, (_, i) => (
          <span
            key={i}
            className={cn("h-1 flex-1 rounded-full", i < step ? "bg-primary" : "bg-muted")}
          />
        ))}
      </div>
      <p className="mt-2 truncate text-[11px] text-muted-foreground">{serviceLabel}</p>
    </div>
  )
);
IntakeStepHeader.displayName = "IntakeStepHeader";

export { IntakeStepHeader };
