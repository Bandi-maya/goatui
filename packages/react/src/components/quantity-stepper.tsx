"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuantityStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}

/** Minus, value, plus. Buttons disable at the limits. */
const QuantityStepper = React.forwardRef<HTMLDivElement, QuantityStepperProps>(
  ({ value, defaultValue = 1, onValueChange, min = 1, max = 9, step = 1, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const n = value ?? inner;
    const bump = (d: number) => {
      const next = Math.min(max, Math.max(min, n + d));
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const btn = "grid size-11 cursor-pointer place-items-center text-lg text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40";
    return (
      <div ref={ref} role="group" aria-label="Quantity" className={cn("inline-flex items-center overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
        <button type="button" aria-label="One fewer" disabled={n <= min} onClick={() => bump(-step)} className={btn}>
          &minus;
        </button>
        <output aria-live="polite" className="min-w-10 text-center text-sm font-semibold tabular-nums text-foreground">
          {n}
        </output>
        <button type="button" aria-label="One more" disabled={n >= max} onClick={() => bump(step)} className={btn}>
          +
        </button>
      </div>
    );
  }
);
QuantityStepper.displayName = "QuantityStepper";

export { QuantityStepper };
