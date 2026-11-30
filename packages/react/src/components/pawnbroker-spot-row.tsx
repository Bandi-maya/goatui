"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawnbrokerSpotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metal as written. */
  metal: string;
  /** Reference price per gram. */
  price: number;
  /** Hours since the price was updated. */
  hours: number;
  /** Hours after which the price is marked old. Defaults to 24. */
  old?: number;
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A reference price row. The metal and the price per gram in large type, a bar for the hours since the update with a tall mark at the old limit, and a line in words (Spot gold $62.40 per g, updated 3 h ago). The price and hours are props from the desk, nothing is advised. */
const PawnbrokerSpotRow = React.forwardRef<HTMLDivElement, PawnbrokerSpotRowProps>(({ metal, price, hours, old = 24, currency = "$", className, ...props }, ref) => {
  const max = Math.max(hours, old) * 1.1 || 1;
  const past = hours > old;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex items-baseline justify-between text-foreground"><span className="text-xs font-bold">{metal}</span><span className="text-lg font-bold tabular-nums">{`${money(price, currency)} per g`}</span></div>
      <div aria-hidden className="relative mt-2 h-3 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: `${(Math.min(hours, max) / max) * 100}%` }} />
        <span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(old / max) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{past ? `Spot ${metal} ${money(price, currency)} per g, updated ${hours} h ago, past the ${old} h mark` : `Spot ${metal} ${money(price, currency)} per g, updated ${hours} h ago`}</p>
    </div>
  );
});
PawnbrokerSpotRow.displayName = "PawnbrokerSpotRow";

export { PawnbrokerSpotRow };
