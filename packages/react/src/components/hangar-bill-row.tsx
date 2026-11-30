"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarBillLine {
  id: string;
  /** Line as written, for example Aircraft hire. */
  label: string;
  /** Quantity of the unit. */
  qty: number;
  /** Unit as written, for example h. */
  unit: string;
  /** Rate for one unit. */
  rate: number;
}

export interface HangarBillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lines of the lesson bill. */
  lines: HangarBillLine[];
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A lesson bill row. Lines such as aircraft hire and instruction, each with the quantity, unit and rate in words (1.4 h at $145.00) and the line amount, then a total line. Quantities and rates are props, the total is only their product added up and nothing is charged. */
const HangarBillRow = React.forwardRef<HTMLDivElement, HangarBillRowProps>(({ lines, currency = "$", className, ...props }, ref) => {
  const total = lines.reduce((a, l) => a + l.qty * l.rate, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {lines.map((l) => (
          <li key={l.id} className="flex items-start justify-between gap-2 text-xs text-foreground">
            <span className="min-w-0"><span className="block text-sm font-semibold">{l.label}</span><span className="block text-muted-foreground">{l.qty} {l.unit} at {money(l.rate, currency)}</span></span>
            <span className="shrink-0 text-sm font-semibold">{money(l.qty * l.rate, currency)}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 border-t-2 border-border pt-2 text-sm font-semibold text-foreground">Total {money(total, currency)}</p>
    </div>
  );
});
HangarBillRow.displayName = "HangarBillRow";

export { HangarBillRow };
