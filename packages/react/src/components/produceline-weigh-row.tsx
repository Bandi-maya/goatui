"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineWeighRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weight on the scale in kilograms. */
  kg: number;
  /** Price for one kilogram. */
  pricePerKg: number;
  /** Currency symbol. */
  currency?: string;
}

const num = (n: number) => Number(n.toFixed(2));
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A scale price row. A weighing bar and a line in words (1.35 kg at $3.20 a kg, $4.32). The price is the weight times the rate for a kilogram. Weight and rate are props from the stall, nothing is charged. */
const ProducelineWeighRow = React.forwardRef<HTMLDivElement, ProducelineWeighRowProps>(({ kg, pricePerKg, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="h-3 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, (kg / 5) * 100)}%` }} /></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${num(kg)} kg at ${money(pricePerKg, currency)} a kg, ${money(kg * pricePerKg, currency)}`}</p>
  </div>
));
ProducelineWeighRow.displayName = "ProducelineWeighRow";

export { ProducelineWeighRow };
