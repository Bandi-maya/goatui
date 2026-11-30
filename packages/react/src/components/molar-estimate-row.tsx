"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarEstimateLine {
  id: string;
  /** Item as written, for example Filling. */
  label: string;
  /** Price of the item. */
  price: number;
  /** True when the insurer covers the item, as the clinic states it. */
  covered: boolean;
}

export interface MolarEstimateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items on the estimate. */
  lines: MolarEstimateLine[];
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A treatment estimate row. Each item with its price and Covered with a tick or Not covered, then three totals worked from the lines (Total, Covered, You pay). The covered flags and prices are props from the clinic, nothing is charged or claimed. */
const MolarEstimateRow = React.forwardRef<HTMLDivElement, MolarEstimateRowProps>(({ lines, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((a, l) => a + l.price, 0);
  const cov = lines.filter((l) => l.covered).reduce((a, l) => a + l.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {lines.map((l) => (
          <li key={l.id} className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="flex items-center gap-1"><span className="text-sm font-semibold">{l.label}</span><span className="inline-flex items-center gap-1 text-muted-foreground">{l.covered ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{l.covered ? "Covered" : "Not covered"}</span></span><span className="font-semibold">{money(l.price, currency)}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">Total {money(total, currency)}, covered {money(cov, currency)}, you pay {money(total - cov, currency)}</p>
    </div>
  );
});
MolarEstimateRow.displayName = "MolarEstimateRow";

export { MolarEstimateRow };
