"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GroupBookingDiscountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Seats in the booking now. */
  seats: number;
  /** Seats needed for the discount, from the scheme. */
  minSeats: number;
  /** Discount percent, from the scheme. */
  percent: number;
  /** Full price per seat. */
  price: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A group booking discount row. Seats against the seats needed, and either the discount in words (Group discount applied, 15% off, $8.50 per seat, $42.50 in total) or how many more seats unlock it. Scheme and prices are props. */
const GroupBookingDiscountRow = React.forwardRef<HTMLDivElement, GroupBookingDiscountRowProps>(({ seats, minSeats, percent, price, currency = "$", className, ...props }, ref) => {
  const on = seats >= minSeats;
  const each = price * (1 - percent / 100);
  const more = minSeats - seats;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", on ? "border-success" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{seats} {seats === 1 ? "seat" : "seats"}</p><p className="text-xs text-muted-foreground">Discount from {minSeats} seats</p></div>
      <p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Group discount applied, ${percent}% off` : `Add ${more} more ${more === 1 ? "seat" : "seats"} for ${percent}% off`}</p>
      <p className="text-xs text-muted-foreground">{on ? `${money(each, currency)} per seat, ${money(each * seats, currency)} in total` : `${money(price, currency)} per seat, ${money(price * seats, currency)} in total`}</p>
    </div>
  );
});
GroupBookingDiscountRow.displayName = "GroupBookingDiscountRow";

export { GroupBookingDiscountRow };
