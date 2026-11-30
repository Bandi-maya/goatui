"use client";

import * as React from "react";
import { cn } from "./utils";

/* Internal helpers shared by the health, fitness and travel components. Not exported from index.ts. */

export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (v: T) => void): [T, (v: T) => void] {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value !== undefined ? value : inner;
  const set = React.useCallback(
    (v: T) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
    [value, onChange]
  );
  return [current, set];
}

export const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export const cardShell = "w-full rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md";

export interface MeterProps {
  value: number;
  max: number;
  label: string;
  className?: string;
  barClassName?: string;
}

/** A thin progress bar with meter semantics. */
export function Meter({ value, max, label, className, barClassName }: MeterProps) {
  const pct = max > 0 ? clamp((value / max) * 100, 0, 100) : 0;
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div className={cn("h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none", barClassName)} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** A 44px square-ish toggle. Pressed means done. */
export const toggleBase = cn("grid min-h-11 min-w-11 place-items-center rounded-lg border text-sm font-medium transition-[background-color,color,transform] active:scale-[0.94]", focusRing);
