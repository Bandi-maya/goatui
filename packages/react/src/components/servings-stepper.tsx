"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ServingsStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
}

/** Minus and plus around a count. Clamped to min and max; buttons disable at the limits. */
const ServingsStepper = React.forwardRef<HTMLDivElement, ServingsStepperProps>(({ value, defaultValue = 4, onValueChange, min = 1, max = 99, unit = "servings", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const set = (n: number) => {
    const next = Math.min(max, Math.max(min, n));
    if (next === v) return;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const btn = "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border text-lg transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label="Servings" className={cn("inline-flex items-center gap-3", className)} {...props}>
      <button type="button" aria-label="Fewer servings" disabled={v <= min} onClick={() => set(v - 1)} className={btn}>−</button>
      <span aria-live="polite" className="min-w-16 text-center text-sm tabular-nums"><strong className="font-semibold">{v}</strong> {unit}</span>
      <button type="button" aria-label="More servings" disabled={v >= max} onClick={() => set(v + 1)} className={btn}>+</button>
    </div>
  );
});
ServingsStepper.displayName = "ServingsStepper";

export { ServingsStepper };
