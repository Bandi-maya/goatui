"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelCityTaxRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tax per person per night, set by the city. */
  rate: number;
  /** Nights stayed. */
  nights: number;
  /** Guests staying. */
  guests: number;
  /** Guests exempt under the local rules, decided by the parent. Defaults to 0. */
  exempt?: number;
  /** Where it is paid, for example Pay at the desk. */
  payAt?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A city tax row. The rate, the nights and guests that pay, and the total written out (3 nights, 2 guests, $12.00). Exempt guests are subtracted from the guests that pay, as given in props, and the row says how many. The rate and exemptions are never looked up. */
const HostelCityTaxRow = React.forwardRef<HTMLDivElement, HostelCityTaxRowProps>(({ rate, nights, guests, exempt = 0, payAt, currency = "$", className, ...props }, ref) => {
  const paying = Math.max(guests - exempt, 0);
  const total = rate * nights * paying;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">City tax</p><p role="status" className="text-sm font-semibold text-foreground">{total === 0 ? "Nothing to pay" : money(total, currency)}</p></div>
      <p className="text-xs text-muted-foreground">{money(rate, currency)} per person a night, {nights} {nights === 1 ? "night" : "nights"}, {paying} {paying === 1 ? "guest pays" : "guests pay"}{exempt > 0 ? `, ${exempt} exempt` : ""}</p>
      {payAt && <p className="text-xs font-semibold text-foreground">{payAt}</p>}
    </div>
  );
});
HostelCityTaxRow.displayName = "HostelCityTaxRow";

export { HostelCityTaxRow };
