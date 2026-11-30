"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Plant name as written. */
  plant: string;
  /** Pot size in litres. */
  potLitres: number;
  /** Price on the tag. */
  price: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const num = (n: number) => Number(n.toFixed(2));

/** A plant tag row. A tag shape with a hole and the name, pot size and price in words (Lavender, 3 L pot, $8.50). The price is a prop from the bench, nothing is charged. */
const PottingbenchTagRow = React.forwardRef<HTMLDivElement, PottingbenchTagRowProps>(({ plant, potLitres, price, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 shrink-0 rounded-full border-2 border-foreground bg-card" /><p role="status" className="text-xs font-semibold text-foreground">{`${plant}, ${num(potLitres)} L pot, ${money(price, currency)}`}</p></div>
  </div>
));
PottingbenchTagRow.displayName = "PottingbenchTagRow";

export { PottingbenchTagRow };
