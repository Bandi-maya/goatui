"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FavoriteOrderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Name you gave the order, for example The usual. */
  name: string;
  /** What is in it. */
  summary: string;
  price: number;
  /** When you last had it, for example Last ordered Tue. */
  last?: string;
  currency?: string;
  onReorder?: () => void;
}

/** A favorite order quick row. A star mark, the name, what is in it, the price and last order, and an Order again button. */
const FavoriteOrderRow = React.forwardRef<HTMLDivElement, FavoriteOrderRowProps>(({ name, summary, price, last, currency = "$", onReorder, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6 shrink-0 text-foreground" fill="currentColor"><path d="M10 2l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.4 5 17.2l1.2-5.6L2 7.8l5.6-.6z" /></svg>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-foreground">{name}</p>
      <p className="text-xs text-foreground">{summary}</p>
      <p className="text-xs text-muted-foreground">{currency}{price.toFixed(2)}{last ? `, ${last}` : ""}</p>
    </div>
    {onReorder && <button type="button" onClick={onReorder} className="shrink-0 inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Order again</button>}
  </div>
));
FavoriteOrderRow.displayName = "FavoriteOrderRow";

export { FavoriteOrderRow };
