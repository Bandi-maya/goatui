"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { money } from "../lib/mkt-utils";

export interface PriceDropBadgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Previous price. */
  from: number;
  /** Current price. */
  to: number;
  when?: string;
  currency?: string;
}

/** Shows how much a price changed. Says "dropped" or "rose" in words. */
const PriceDropBadgeRow = React.forwardRef<HTMLDivElement, PriceDropBadgeRowProps>(({ from, to, when, currency = "$", className, ...props }, ref) => {
  const diff = from - to;
  const pct = from > 0 ? Math.abs(Math.round((diff / from) * 100)) : 0;
  const text = diff > 0 ? `Price dropped ${money(diff, currency)} (${pct}%)` : diff < 0 ? `Price rose ${money(-diff, currency)} (${pct}%)` : "Price unchanged";
  return (
    <div ref={ref} className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", diff > 0 ? "bg-success text-background" : diff < 0 ? "bg-warning text-background" : "bg-secondary text-secondary-foreground")}>{diff > 0 ? "Drop" : diff < 0 ? "Rise" : "Same"}</span>
      <div className="min-w-0 flex-1"><strong className="block text-sm">{text}</strong><span className="text-xs text-muted-foreground"><s>{money(from, currency)}</s> to {money(to, currency)}{when ? ` · ${when}` : ""}</span></div>
    </div>
  );
});
PriceDropBadgeRow.displayName = "PriceDropBadgeRow";

export { PriceDropBadgeRow };
