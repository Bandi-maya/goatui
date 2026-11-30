"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WeightPickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Produce name. */
  produce: string;
  /** Price per kilogram. */
  perKg: number;
  /** Controlled weight in kilograms. */
  value?: number;
  /** Initial weight in kilograms. */
  defaultValue?: number;
  onValueChange?: (kg: number) => void;
  /** Step in kilograms. */
  step?: number;
  /** Most kilograms the stall holds. */
  max?: number;
  currency?: string;
}

/** A weight picker row. Minus and plus buttons move by a step (a quarter kilo by default), the weight and the price for it are shown as text, and each button switches off at its limit. */
const WeightPickerRow = React.forwardRef<HTMLDivElement, WeightPickerRowProps>(({ produce, perKg, value, defaultValue = 0.5, onValueChange, step = 0.25, max = 5, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(step, Math.round(n / step) * step)); if (value === undefined) setInner(c); onValueChange?.(c); };
  const btn = "flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-2 rounded-md border border-border bg-card p-3 sm:gap-3", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{produce}</p>
        <p className="text-xs text-muted-foreground">{currency}{perKg.toFixed(2)} per kg</p>
      </div>
      <button type="button" aria-label={`Less ${produce}`} disabled={v <= step} onClick={() => set(v - step)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <div className="w-16 shrink-0 text-center" role="status" aria-live="polite">
        <p className="text-sm font-semibold tabular-nums text-foreground">{v} kg</p>
        <p className="text-xs tabular-nums text-muted-foreground">{currency}{(v * perKg).toFixed(2)}</p>
      </div>
      <button type="button" aria-label={`More ${produce}`} disabled={v >= max} onClick={() => set(v + step)} className={btn}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
});
WeightPickerRow.displayName = "WeightPickerRow";

export { WeightPickerRow };
