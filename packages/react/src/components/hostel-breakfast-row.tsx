"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HostelBreakfastRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Whether breakfast is included in the rate. */
  included: boolean;
  /** Serving hours text, for example 07:30 to 10:00. */
  hours: string;
  /** What is on offer, for example Toast, cereal, fruit. */
  items?: string;
  /** Price per person when not included. */
  price?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A free breakfast row. Breakfast included or Breakfast not included with the price when there is one, the serving hours and what is on offer. A success frame with a mark when included. A display row, everything is a prop. */
const HostelBreakfastRow = React.forwardRef<HTMLDivElement, HostelBreakfastRowProps>(({ included, hours, items, price, currency = "$", className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", included ? "border-success" : "border-border", className)} {...props}>
    <p role="status" className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{included && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{included ? "Breakfast included" : price !== undefined ? `Breakfast not included, ${money(price, currency)} each` : "Breakfast not included"}</p>
    <p className="text-xs text-muted-foreground">Served {hours}</p>
    {items && <p className="break-words text-xs text-foreground">{items}</p>}
  </div>
));
HostelBreakfastRow.displayName = "HostelBreakfastRow";

export { HostelBreakfastRow };
