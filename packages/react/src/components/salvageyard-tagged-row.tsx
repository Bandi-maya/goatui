"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SalvageyardTaggedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items with a price tag. */
  tagged: number;
  /** Items in the yard. */
  items: number;
}


/** A price tags row. A tag shape with the tagged count over the item total, and a line in words (Tagged 38 of 52 items, 14 not tagged, or Tagged all 52 items). Counts are props from the desk, nothing is advised. */
const SalvageyardTaggedRow = React.forwardRef<HTMLDivElement, SalvageyardTaggedRowProps>(({ tagged, items, className, ...props }, ref) => {
  const t = Math.min(tagged, items);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
      <svg aria-hidden viewBox="0 0 48 32" className="h-10 w-14 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"><path d="M4 6a2 2 0 0 1 2-2h26l12 12-12 12H6a2 2 0 0 1-2-2z" /><circle cx="12" cy="16" r="2.5" /></svg>
      <div className="flex-1"><p aria-hidden className="text-lg font-bold tabular-nums text-foreground">{`${t} / ${items}`}</p><p role="status" className="text-xs font-semibold text-foreground">{t >= items ? `Tagged all ${items} items` : `Tagged ${t} of ${items} items, ${items - t} not tagged`}</p></div>
    </div>
  );
});
SalvageyardTaggedRow.displayName = "SalvageyardTaggedRow";

export { SalvageyardTaggedRow };
