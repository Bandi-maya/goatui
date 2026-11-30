"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeatTier {
  minSeats: number;
  perSeat: number;
}

export interface SeatStepperProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  tiers: SeatTier[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (seats: number) => void;
  min?: number;
  max?: number;
  currency?: string;
  periodLabel?: string;
}

/** Seat-count stepper whose per-seat price drops as tiers kick in. */
const SeatStepper = React.forwardRef<HTMLElement, SeatStepperProps>(
  ({ className, "aria-label": ariaLabel, title = "Seats", tiers, value, defaultValue = 1, onValueChange, min = 1, max = 999, currency = "$", periodLabel = "/ mo", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const seats = value ?? inner;
    const set = (n: number) => {
      const v = Math.max(min, Math.min(max, n));
      if (v === seats) return;
      if (value === undefined) setInner(v);
      onValueChange?.(v);
    };
    const tier = [...tiers].sort((a, b) => a.minSeats - b.minSeats).reduce((acc, t) => (seats >= t.minSeats ? t : acc), tiers[0]);
    const total = seats * (tier?.perSeat ?? 0);
    const btn =
      "inline-flex size-11 items-center justify-center rounded-xl border border-border text-lg font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-foreground">{title}</span>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Remove a seat" disabled={seats <= min} onClick={() => set(seats - 1)} className={btn}>−</button>
                <span aria-live="polite" className="w-12 text-center text-lg font-semibold tabular-nums text-foreground">{seats}</span>
                <button type="button" aria-label="Add a seat" disabled={seats >= max} onClick={() => set(seats + 1)} className={btn}>+</button>
              </div>
            </div>
            <div aria-live="polite" className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
              <span className="text-sm text-muted-foreground">
                {currency}{tier?.perSeat ?? 0} / seat{tiers.length > 1 && tier && tier.minSeats > 1 ? ` (${tier.minSeats}+ tier)` : ""}
              </span>
              <span className="text-xl font-semibold tabular-nums tracking-tight text-foreground">
                {currency}{total.toLocaleString()}
                <span className="text-xs font-normal text-muted-foreground"> {periodLabel}</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }
);
SeatStepper.displayName = "SeatStepper";

export { SeatStepper };
