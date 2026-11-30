"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { PlusIcon } from "../lib/select-shared";

export interface TravellerCount {
  id: string;
  /** e.g. "Adults". */
  label: string;
  /** e.g. "12+ years". */
  hint?: string;
  count: number;
  min?: number;
  max?: number;
}

export interface TravellerCountStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  travellers?: TravellerCount[];
  onChange?: (id: string, count: number) => void;
}

/** Traveller count stepper: adults / children / infants counters with min and max. */
export const TravellerCountStepper = React.forwardRef<HTMLDivElement, TravellerCountStepperProps>(function TravellerCountStepper(
  { className, travellers = [], onChange, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs divide-y divide-border rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      {travellers.map((t) => {
        const min = t.min ?? 0;
        const max = t.max ?? 9;
        return (
          <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{t.label}</p>
              {t.hint && <p className="text-xs text-muted-foreground">{t.hint}</p>}
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                aria-label={`Decrease ${t.label}`}
                disabled={t.count <= min}
                onClick={() => onChange?.(t.id, t.count - 1)}
                className={cn("flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M1 5h8" /></svg>
              </button>
              <span aria-live="polite" className="w-4 text-center text-sm font-semibold tabular-nums text-foreground">{t.count}</span>
              <button
                type="button"
                aria-label={`Increase ${t.label}`}
                disabled={t.count >= max}
                onClick={() => onChange?.(t.id, t.count + 1)}
                className={cn("flex size-7 items-center justify-center rounded-full border border-border text-foreground transition-colors disabled:opacity-30 motion-reduce:transition-none", FOCUS_RING)}
              >
                <PlusIcon size={10} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
});
