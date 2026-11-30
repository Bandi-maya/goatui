"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterPayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Takings in cash. */
  cash: number;
  /** Takings by card. */
  card: number;
  /** Takings by contactless. */
  contactless: number;
  /** Currency symbol shown before each amount. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A payment kinds row. One bar split in three, solid for cash, dashed for card and a plain outline for contactless, each with its word, and a line in words (Pay $120.00, cash $40.00, card $50.00, contactless $30.00). Amounts are props from the desk, nothing is advised. */
const BakerycounterPayRow = React.forwardRef<HTMLDivElement, BakerycounterPayRowProps>(({ cash, card, contactless, currency = "$", className, ...props }, ref) => {
  const total = cash + card + contactless;
  const w = (n: number) => `${total === 0 ? 0 : (n / total) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-7 overflow-hidden rounded-md border-2 border-foreground text-xs font-bold">
        <span className="flex items-center overflow-hidden bg-foreground px-1.5 text-background" style={{ width: w(cash) }}>{cash > 0 ? "cash" : null}</span>
        <span className="flex items-center overflow-hidden border-x-2 border-dashed border-foreground px-1.5 text-foreground" style={{ width: w(card) }}>{card > 0 ? "card" : null}</span>
        <span className="flex flex-1 items-center overflow-hidden px-1.5 text-foreground">{contactless > 0 ? "tap" : null}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pay ${money(total, currency)}, cash ${money(cash, currency)}, card ${money(card, currency)}, contactless ${money(contactless, currency)}`}</p>
    </div>
  );
});
BakerycounterPayRow.displayName = "BakerycounterPayRow";

export { BakerycounterPayRow };
