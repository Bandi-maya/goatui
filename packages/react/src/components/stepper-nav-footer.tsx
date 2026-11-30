"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface StepperNavFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Current step (1-based). */
  step?: number;
  totalSteps?: number;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
  onBack?: () => void;
  onNext?: () => void;
}

/** Stepper navigation footer: back / next with a step indicator. */
export const StepperNavFooter = React.forwardRef<HTMLElement, StepperNavFooterProps>(function StepperNavFooter(
  { className, step = 1, totalSteps = 1, nextLabel = "Next", backLabel = "Back", nextDisabled = false, onBack, onNext, ...props }, ref
) {
  return (
    <footer ref={ref} className={cn("flex w-full max-w-md items-center justify-between gap-3 border-t border-border bg-card px-4 py-3", className)} {...props}>
      <button
        type="button"
        onClick={onBack}
        disabled={step <= 1}
        className={cn("rounded-full px-4 py-1.5 text-sm font-medium text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
      >
        {backLabel}
      </button>
      <p aria-label={`Step ${step} of ${totalSteps}`} className="flex items-center gap-1.5">
        {Array.from({ length: totalSteps }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn("size-1.5 rounded-full transition-colors duration-200 ease-out motion-reduce:transition-none", i < step ? "bg-primary" : "bg-muted-foreground/30")}
          />
        ))}
      </p>
      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className={cn("rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-transform duration-150 ease-out active:scale-95 disabled:opacity-40 motion-reduce:transition-none", FOCUS_RING)}
      >
        {step >= totalSteps ? "Done" : nextLabel}
      </button>
    </footer>
  );
});
