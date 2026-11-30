"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixDeduction {
  id: string;
  /** Reason as written, for example Cracked screen. */
  label: string;
  /** Amount taken off. */
  amount: number;
}

export interface ScreenfixTradeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Base value the kiosk lists for the model. */
  baseValue: number;
  /** Deductions found at the check. */
  deductions: ScreenfixDeduction[];
  /** Currency symbol. */
  currency?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A trade in offer row. The base value, each deduction with its amount, and the offer in words (Offer $145.00, $220.00 less 2 deductions totalling $75.00). The offer never drops below zero. Values are props from the kiosk, nothing is paid. */
const ScreenfixTradeRow = React.forwardRef<HTMLDivElement, ScreenfixTradeRowProps>(({ baseValue, deductions, currency = "$", className, ...props }, ref) => {
  const sum = deductions.reduce((a, d) => a + d.amount, 0);
  const net = Math.max(0, baseValue - sum);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-0.5"><li className="flex justify-between text-xs text-foreground"><span>Base value</span><span className="font-semibold">{money(baseValue, currency)}</span></li>{deductions.map((d) => <li key={d.id} className="flex justify-between text-xs text-foreground"><span>{d.label}</span><span className="font-semibold">-{money(d.amount, currency)}</span></li>)}</ul>
      <p role="status" className="mt-2 border-t-2 border-border pt-2 text-xs font-semibold text-foreground">{`Offer ${money(net, currency)}, ${money(baseValue, currency)} less ${plural(deductions.length, "deduction")} totalling ${money(sum, currency)}`}</p>
    </div>
  );
});
ScreenfixTradeRow.displayName = "ScreenfixTradeRow";

export { ScreenfixTradeRow };
