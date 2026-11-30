"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BaggageAllowance {
  id: string;
  /** e.g. "Cabin bag". */
  label: string;
  /** e.g. "7 kg" or "23 kg x 2". */
  allowance: string;
  included?: boolean;
  note?: string;
}

export interface BaggageAllowanceChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  allowances?: BaggageAllowance[];
}

/** Baggage allowance chips: included and extra allowances at a glance. */
export const BaggageAllowanceChips = React.forwardRef<HTMLDivElement, BaggageAllowanceChipsProps>(function BaggageAllowanceChips(
  { className, title = "Baggage", allowances = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <h3 className="mb-2 text-sm font-semibold text-foreground">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {allowances.map((a) => (
          <li
            key={a.id}
            className={cn(
              "rounded-lg border px-3 py-2",
              a.included === false ? "border-dashed border-border bg-background" : "border-border bg-card"
            )}
          >
            <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              {a.label}
              <span className="tabular-nums text-muted-foreground">{a.allowance}</span>
            </span>
            {a.note && <span className="block text-[10px] text-muted-foreground">{a.note}</span>}
            {a.included === false && <span className="block text-[10px] font-semibold text-warning">Not included</span>}
          </li>
        ))}
      </ul>
    </div>
  );
});
