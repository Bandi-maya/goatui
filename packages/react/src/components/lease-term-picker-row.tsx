"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface LeaseTermOption {
  months: number;
  rentPerMonth: number;
}

export interface LeaseTermPickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  options?: LeaseTermOption[];
  defaultMonths?: number;
  onMonthsChange?: (months: number) => void;
}

const DEMO: LeaseTermOption[] = [
  { months: 6, rentPerMonth: 41000 },
  { months: 11, rentPerMonth: 38000 },
  { months: 24, rentPerMonth: 36500 },
];

/** Lease term picker row: choose a lease length, each showing its monthly rent. */
export const LeaseTermPickerRow = React.forwardRef<HTMLDivElement, LeaseTermPickerRowProps>(function LeaseTermPickerRow(
  { className, options = DEMO, defaultMonths = 11, onMonthsChange, ...props }, ref
) {
  const [months, setMonths] = React.useState(defaultMonths);
  return (
    <div ref={ref} role="radiogroup" aria-label="Lease term" className={cn("flex w-full flex-wrap gap-2", className)} {...props}>
      {options.map((o) => {
        const on = o.months === months;
        return (
          <button
            key={o.months}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => { setMonths(o.months); onMonthsChange?.(o.months); }}
            className={cn("rounded-lg border px-3 py-2 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING)}
          >
            <span className="block text-sm font-semibold tabular-nums text-foreground">{o.months} months</span>
            <span className="block text-xs tabular-nums text-muted-foreground">{o.rentPerMonth.toLocaleString("en-IN")}/mo</span>
          </button>
        );
      })}
    </div>
  );
});
