"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface OrderTrackerStep {
  id: string;
  label: string;
  /** Timestamp once reached, e.g. "7:42 PM". */
  at?: string;
}

export interface OrderTrackerStepsProps extends React.HTMLAttributes<HTMLDivElement> {
  steps?: OrderTrackerStep[];
  /** Index of the current step (0-based). Steps before it are done. */
  currentIndex?: number;
}

/** Order tracker steps: horizontal food-order progress (received, preparing, on the way, delivered). */
export const OrderTrackerSteps = React.forwardRef<HTMLDivElement, OrderTrackerStepsProps>(function OrderTrackerSteps(
  { className, steps = [], currentIndex = 0, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
      <ol className="flex items-start">
        {steps.map((s, i) => {
          const done = i < currentIndex;
          const current = i === currentIndex;
          return (
            <li key={s.id} aria-current={current ? "step" : undefined} className={cn("flex flex-1 flex-col items-center gap-1.5 text-center", i > 0 && "relative")}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={cn("absolute left-[calc(-50%+12px)] right-[calc(50%+12px)] top-3 h-0.5 rounded-full transition-colors duration-300 ease-out", done || current ? "bg-success" : "bg-border")}
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-6 items-center justify-center rounded-full border text-[10px] font-semibold transition-colors duration-300 ease-out",
                  done ? "border-success bg-success text-success-foreground" : current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
                )}
              >
                {done ? <TickIcon size={11} /> : i + 1}
              </span>
              <span className={cn("text-xs", current ? "font-semibold text-foreground" : "text-muted-foreground")}>{s.label}</span>
              {s.at && (done || current) && <span className="text-[10px] tabular-nums text-muted-foreground">{s.at}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
});
