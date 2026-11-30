"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineMixRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items in the mixed bag. */
  parts: ProducelineMixPart[];
  /** Currency symbol. */
  currency?: string;
}

export interface ProducelineMixPart {
  id: string;
  /** Item as written. */
  label: string;
  /** Weight in kilograms. */
  kg: number;
  /** Price for one kilogram. */
  rate: number;
}
const num = (n: number) => Number(n.toFixed(2));
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A mixed bag row. A bar split by the weight of each item and a line in words (Apples 1 kg, Pears 0.5 kg, 1.5 kg, $4.50). Each item is priced by its own rate for a kilogram. Weights and rates are props from the stall, nothing is charged. */
const ProducelineMixRow = React.forwardRef<HTMLDivElement, ProducelineMixRowProps>(({ parts, currency = "$", className, ...props }, ref) => {
  const kg = parts.reduce((a, p) => a + p.kg, 0);
  const cost = parts.reduce((a, p) => a + p.kg * p.rate, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card">{parts.map((p, i) => (<span key={p.id} className={cn("h-full border-r-2 border-card", i % 2 === 0 ? "bg-foreground" : "bg-muted")} style={{ width: `${kg ? (p.kg / kg) * 100 : 0}%` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${parts.map((p) => `${p.label} ${num(p.kg)} kg`).join(", ")}, ${num(kg)} kg, ${money(cost, currency)}`}</p>
    </div>
  );
});
ProducelineMixRow.displayName = "ProducelineMixRow";

export { ProducelineMixRow };
