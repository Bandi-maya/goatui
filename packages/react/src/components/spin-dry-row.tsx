"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SpinDryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Controlled dry minutes. */
  minutes?: number;
  /** Initial dry minutes when uncontrolled. */
  defaultMinutes?: number;
  /** Called with the minutes when they change. */
  onMinutesChange?: (minutes: number) => void;
  /** Minutes added by one press. */
  step?: number;
  /** Most minutes the dryer sells. */
  max?: number;
  /** Price of one step. */
  pricePerStep: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A dry time row. A stepper with minus and plus buttons that stop at zero and the most the dryer sells, the minutes in words (No time, 30 min) and the total price worked from the steps. Controlled or uncontrolled. Prices come from props, nothing is charged. */
const SpinDryRow = React.forwardRef<HTMLDivElement, SpinDryRowProps>(({ minutes, defaultMinutes = 0, onMinutesChange, step = 10, max = 60, pricePerStep, currency = "$", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultMinutes);
  const cur = minutes ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(0, n)); if (minutes === undefined) setInner(c); onMinutesChange?.(c); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="Less dry time" disabled={cur <= 0} onClick={() => set(cur - step)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button>
        <p role="status" className="text-center text-sm font-semibold text-foreground">{cur === 0 ? "No time" : `${cur} min, ${money((cur / step) * pricePerStep, currency)}`}</p>
        <button type="button" aria-label="More dry time" disabled={cur >= max} onClick={() => set(cur + step)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button>
      </div>
      <p className="mt-1 text-center text-xs text-muted-foreground">{money(pricePerStep, currency)} for each {step} min, up to {max} min</p>
    </div>
  );
});
SpinDryRow.displayName = "SpinDryRow";

export { SpinDryRow };
