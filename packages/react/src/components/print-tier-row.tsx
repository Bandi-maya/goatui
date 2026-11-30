"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintBreak {
  /** Quantity where this price starts. */
  from: number;
  /** Price for each at this quantity. */
  price: number;
}

export interface PrintTierRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Price breaks in order of quantity. */
  breaks: PrintBreak[];
  /** Current quantity. */
  quantity: number;
  /** What is counted. Defaults to prints. */
  noun?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price tier row for quantity breaks. A table of quantity ranges and the price for each, the range that holds the current quantity marked with a tick and a primary frame, and a line in words (At 12 prints, $0.30 each, 38 more for $0.22 each). At the last break it says Lowest price reached. Breaks are props. */
const PrintTierRow = React.forwardRef<HTMLDivElement, PrintTierRowProps>(({ breaks, quantity, noun = "prints", currency = "$", className, ...props }, ref) => {
  const idx = breaks.reduce((a, b, i) => (quantity >= b.from ? i : a), -1);
  const next = breaks[idx + 1];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{breaks.map((b, i) => { const on = i === idx; const to = breaks[i + 1] ? breaks[i + 1].from - 1 : undefined; return <li key={b.from} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs", on ? "border-primary" : "border-border")}><span className="inline-flex items-center gap-1 font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{to === undefined ? `${b.from} or more` : b.from === to ? `${b.from}` : `${b.from} to ${to}`}</span><span className="text-foreground">{money(b.price, currency)} each</span></li>; })}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{idx < 0 ? `At ${quantity} ${noun}, below the first break` : `At ${quantity} ${noun}, ${money(breaks[idx].price, currency)} each`}{next ? `, ${next.from - quantity} more for ${money(next.price, currency)} each` : idx >= 0 ? ", Lowest price reached" : ""}</p>
    </div>
  );
});
PrintTierRow.displayName = "PrintTierRow";

export { PrintTierRow };
