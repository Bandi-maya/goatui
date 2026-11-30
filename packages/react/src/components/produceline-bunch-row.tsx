"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineBunchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bunches bought. */
  bunches: number;
  /** Pieces in one bunch. */
  perBunch: number;
  /** Price for one bunch. */
  price: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bunch count row. One tied block per bunch and a line in words (4 bunches of 6, 24 pieces, $2.50 a bunch, $10.00). Counts and the price are props from the stall, nothing is charged. */
const ProducelineBunchRow = React.forwardRef<HTMLDivElement, ProducelineBunchRowProps>(({ bunches, perBunch, price, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: bunches }, (_, i) => (<span key={i} className="h-6 w-8 rounded-md border-2 border-foreground bg-muted" />))}</div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(bunches, "bunch").replace("bunchs", "bunches")} of ${perBunch}, ${plural(bunches * perBunch, "piece")}, ${money(price, currency)} a bunch, ${money(bunches * price, currency)}`}</p>
  </div>
));
ProducelineBunchRow.displayName = "ProducelineBunchRow";

export { ProducelineBunchRow };
