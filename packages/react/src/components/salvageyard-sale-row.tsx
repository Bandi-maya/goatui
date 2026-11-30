"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardSaleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day of the sale week, counting from 1. */
  day: number;
  /** Days in the sale week. */
  days: number;
}


/** A sale week row. A joined strip with a cell for each day, past days ticked, the day now solid and days to come dashed, and a line in words (Sale day 3 of 7, or Sale ended after 7 days). Numbers are props from the desk, nothing is advised. */
const SalvageyardSaleRow = React.forwardRef<HTMLDivElement, SalvageyardSaleRowProps>(({ day, days, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol aria-hidden className="flex">{Array.from({ length: days }, (_, i) => (<li key={i} className={cn("flex h-8 flex-1 items-center justify-center gap-0.5 border-2 border-foreground text-xs font-bold tabular-nums first:rounded-l-md last:rounded-r-md", i + 1 === day ? "bg-foreground text-card" : i + 1 > day ? "border-dashed text-foreground" : "text-foreground")}>{i + 1 < day ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{i + 1}</li>))}</ol>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{day > days ? `Sale ended after ${days} days` : `Sale day ${day} of ${days}`}</p>
  </div>
));
SalvageyardSaleRow.displayName = "SalvageyardSaleRow";

export { SalvageyardSaleRow };
