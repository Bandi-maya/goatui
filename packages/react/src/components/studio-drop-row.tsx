"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioRate {
  id: string;
  /** Rate name, for example Peak. */
  label: string;
  /** Price for one class. */
  price: number;
  /** Note, for example Weekdays after 17:00. */
  note?: string;
}

export interface StudioDropRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Drop in rates. */
  rates: StudioRate[];
  /** Id of the rate that applies to the member. */
  yourId?: string;
  /** Pack price for one class, shown for comparison as a plain figure. */
  packPerClass?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A drop in price row. A table of drop in rates with the price and a note, the rate that applies marked Your rate in words with a tick and a primary frame, and a plain line with the pack price for one class when given. Prices are props, nothing is compared or advised. */
const StudioDropRow = React.forwardRef<HTMLDivElement, StudioDropRowProps>(({ rates, yourId, packPerClass, currency = "$", className, ...props }, ref) => {
  const mine = rates.find((r) => r.id === yourId);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {rates.map((r) => { const on = r.id === yourId; return (
          <li key={r.id} className={cn("flex flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{r.label}</span>{r.note && <span className="block text-xs text-muted-foreground">{r.note}</span>}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{money(r.price, currency)}{on && <span className="text-xs">Your rate</span>}</span>
          </li>); })}
      </ul>
      {packPerClass !== undefined && <p className="mt-1 text-xs text-muted-foreground">Pack price per class {money(packPerClass, currency)}</p>}
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{mine ? `Your rate: ${mine.label}, ${money(mine.price, currency)} a class` : "No rate set for you"}</p>
    </div>
  );
});
StudioDropRow.displayName = "StudioDropRow";

export { StudioDropRow };
