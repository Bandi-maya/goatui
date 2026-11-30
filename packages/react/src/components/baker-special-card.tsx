"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerSpecialCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Special name. */
  name: string;
  /** Short note from the baker. */
  note: string;
  /** Baker name. */
  baker: string;
  price: number;
  /** Days it is made, for example Saturday only. */
  days: string;
  /** Pieces left in the run. */
  left: number;
  currency?: string;
  onOrder?: () => void;
}

/** A baker special card. A Baker special label with the days, the name, a note in quotes with the baker's name, the price, how many are left in words and an Order button. */
const BakerSpecialCard = React.forwardRef<HTMLDivElement, BakerSpecialCardProps>(({ name, note, baker, price, days, left, currency = "$", onOrder, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border-2 border-foreground bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Baker special, {days}</p>
    <p className="mt-0.5 text-lg font-semibold text-foreground">{name}</p>
    <blockquote className="mt-2 border-l-4 border-foreground pl-3 text-sm italic text-foreground">{note}<footer className="mt-0.5 text-xs not-italic text-muted-foreground">{baker}, head baker</footer></blockquote>
    <div className="mt-3 flex items-center justify-between gap-2">
      <div>
        <p className="text-base font-semibold tabular-nums text-foreground">{currency}{price.toFixed(2)}</p>
        <p className="text-xs font-semibold text-foreground">{left === 0 ? "Sold out" : `Only ${left} ${left === 1 ? "left" : "left in this run"}`}</p>
      </div>
      {onOrder && <button type="button" disabled={left === 0} onClick={onOrder} className="inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Order</button>}
    </div>
  </div>
));
BakerSpecialCard.displayName = "BakerSpecialCard";

export { BakerSpecialCard };
