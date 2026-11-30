"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** One handoff step for a child flying alone. */
export interface HandoffStep {
  label: string;
  done: boolean;
}

/** Unaccompanied minor: who has your child at each step of the trip. */
export interface MinorTravelHandoffRowProps extends React.HTMLAttributes<HTMLDivElement> {
  childLabel?: string;
  steps?: HandoffStep[];
}

const DEFAULT_STEPS: HandoffStep[] = [
  { label: "Handed to ground staff, Sample Airport", done: true },
  { label: "Through security with escort", done: true },
  { label: "Seated with the cabin crew", done: false },
  { label: "Met at arrivals by named guardian", done: false },
];

export const MinorTravelHandoffRow = React.forwardRef<HTMLDivElement, MinorTravelHandoffRowProps>(
  function MinorTravelHandoffRow(
    { className, childLabel = "Sample child, 9", steps = DEFAULT_STEPS, ...props },
    ref
  ) {
    const doneCount = steps.filter((s) => s.done).length;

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
          <p className="text-sm font-medium text-foreground">Flying solo: {childLabel}</p>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium tabular-nums text-primary">
            {doneCount}/{steps.length}
          </span>
        </div>
        <ol className="mt-2 space-y-1.5">
          {steps.map((step, i) => (
            <li key={step.label} className="flex items-center gap-2 text-xs">
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                  step.done
                    ? "bg-success/15 text-success"
                    : i === doneCount
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground"
                )}
                aria-hidden="true"
              >
                {step.done && <CheckIcon className="h-2.5 w-2.5" />}
              </span>
              <span className={step.done ? "text-muted-foreground" : "text-foreground"}>
                {step.label}
                {i === doneCount && !step.done && (
                  <span className="ml-1 text-primary">(now)</span>
                )}
              </span>
            </li>
          ))}
        </ol>
        <p role="status" className="mt-2 text-xs text-muted-foreground">
          Every handoff is signed between named staff; you get a text at each step.
        </p>
      </div>
    );
  }
);

export default MinorTravelHandoffRow;
