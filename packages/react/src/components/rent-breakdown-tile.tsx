"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RentLine {
  label: string;
  amount: number;
}

export interface RentBreakdownTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lines?: RentLine[];
}

const DEMO: RentLine[] = [
  { label: "Base rent", amount: 38000 },
  { label: "Maintenance", amount: 3200 },
  { label: "Parking", amount: 1500 },
  { label: "Water and internet", amount: 1800 },
];

/** Rent breakdown tile: monthly rent plus recurring charges and the true total. */
export const RentBreakdownTile = React.forwardRef<HTMLDivElement, RentBreakdownTileProps>(function RentBreakdownTile(
  { className, lines = DEMO, ...props }, ref
) {
  const total = lines.reduce((s, l) => s + l.amount, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Monthly cost</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{total.toLocaleString("en-IN")}</p>
      <dl className="mt-2 space-y-1">
        {lines.map((l) => (
          <div key={l.label} className="flex items-baseline justify-between gap-3 text-xs">
            <dt className="min-w-0 break-words text-muted-foreground">{l.label}</dt>
            <dd className="shrink-0 font-medium tabular-nums text-foreground">{l.amount.toLocaleString("en-IN")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
