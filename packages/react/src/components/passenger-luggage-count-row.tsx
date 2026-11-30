"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PassengerLuggageCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  passengers?: number;
  bags?: number;
  maxPassengers?: number;
  maxBags?: number;
  onChange?: (value: { passengers: number; bags: number }) => void;
}

const STEP = "flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-sm font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

/** Passenger count and luggage row: how many people and bags for the ride, with limits for the car. */
export const PassengerLuggageCountRow = React.forwardRef<HTMLDivElement, PassengerLuggageCountRowProps>(function PassengerLuggageCountRow(
  { className, passengers = 2, bags = 1, maxPassengers = 4, maxBags = 3, onChange, ...props }, ref
) {
  const [p, setP] = React.useState(passengers);
  const [b, setB] = React.useState(bags);
  const set = (np: number, nb: number) => { setP(np); setB(nb); onChange?.({ passengers: np, bags: nb }); };
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center justify-between gap-3 py-1">
        <span className="text-sm font-medium text-foreground">Passengers</span>
        <span className="flex items-center gap-2">
          <button type="button" aria-label="Fewer passengers" disabled={p <= 1} onClick={() => set(p - 1, b)} className={cn(STEP, FOCUS_RING)}>-</button>
          <span aria-live="polite" className="w-5 text-center text-sm font-semibold tabular-nums text-foreground">{p}</span>
          <button type="button" aria-label="More passengers" disabled={p >= maxPassengers} onClick={() => set(p + 1, b)} className={cn(STEP, FOCUS_RING)}>+</button>
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 py-1">
        <span className="text-sm font-medium text-foreground">Bags</span>
        <span className="flex items-center gap-2">
          <button type="button" aria-label="Fewer bags" disabled={b <= 0} onClick={() => set(p, b - 1)} className={cn(STEP, FOCUS_RING)}>-</button>
          <span aria-live="polite" className="w-5 text-center text-sm font-semibold tabular-nums text-foreground">{b}</span>
          <button type="button" aria-label="More bags" disabled={b >= maxBags} onClick={() => set(p, b + 1)} className={cn(STEP, FOCUS_RING)}>+</button>
        </span>
      </div>
    </div>
  );
});
