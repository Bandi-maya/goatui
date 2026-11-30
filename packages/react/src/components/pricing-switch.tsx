"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PricingSwitchRow {
  term: string;
  value: string;
}

export interface PricingSwitchProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  "aria-label": string;
  /** Label next to the switch. */
  switchLabel?: string;
  /** Rows shown while the switch is off. */
  offRows?: PricingSwitchRow[];
  /** Rows shown while the switch is on. */
  onRows?: PricingSwitchRow[];
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** Single-switch pricing table: flipping the switch swaps the whole spec sheet. */
const PricingSwitch = React.forwardRef<HTMLElement, PricingSwitchProps>(
  ({ className, "aria-label": ariaLabel, switchLabel = "Team plan", offRows = [], onRows = [], checked, defaultChecked = false, onCheckedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const on = checked ?? inner;
    const labelId = React.useId();
    const toggle = () => {
      if (checked === undefined) setInner(!on);
      onCheckedChange?.(!on);
    };
    const rows = on ? onRows : offRows;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
            <span id={labelId} className="text-sm font-medium text-foreground">{switchLabel}</span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-labelledby={labelId}
              onClick={toggle}
              className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={cn("relative block h-7 w-12 rounded-full transition-colors duration-200", on ? "bg-primary" : "bg-secondary")}>
                <span
                  className="absolute left-0.5 top-0.5 block h-6 w-6 rounded-full bg-card shadow transition-transform duration-200 motion-reduce:transition-none"
                  style={{ transform: on ? "translateX(20px)" : "none" }}
                />
              </span>
            </button>
          </div>
          <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
            {rows.map((r) => (
              <div key={r.term} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-4 py-3">
                <dt className="text-sm text-muted-foreground">{r.term}</dt>
                <dd className="ml-auto min-w-0 break-words text-right text-sm font-medium tabular-nums text-foreground">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }
);
PricingSwitch.displayName = "PricingSwitch";

export { PricingSwitch };
