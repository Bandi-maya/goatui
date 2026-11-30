"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BidIncrementPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Current highest bid. */
  current: number;
  /** Increments offered as buttons, smallest first. */
  increments: readonly number[];
  currency?: string;
  /** Who holds the high bid. */
  leader?: "you" | "other";
  bidderCount?: number;
  /** Called with the new bid amount after Place bid. */
  onPlaceBid?: (amount: number) => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const money = (c: string, n: number) => `${c}${n.toLocaleString("en-US")}`;

/** The current bid and a row of increment buttons. Picking an increment shows the new bid as the amount you would place, and Place bid commits it. The panel says who leads, with words, and how many bidders are in. */
const BidIncrementPanel = React.forwardRef<HTMLDivElement, BidIncrementPanelProps>(({ current, increments, currency = "$", leader, bidderCount, onPlaceBid, className, ...props }, ref) => {
  const [pick, setPick] = React.useState<number | null>(null), next = pick === null ? null : current + pick;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Current bid</p>
      <p className="text-3xl font-semibold tabular-nums text-foreground">{money(currency, current)}</p>
      <p className="text-xs text-muted-foreground">{leader === "you" ? "You are the high bidder." : leader === "other" ? "Another bidder leads." : "No leader yet."}{bidderCount !== undefined && ` ${bidderCount} bidder${bidderCount === 1 ? "" : "s"}.`}</p>
      <div role="radiogroup" aria-label="Bid increment" className="mt-3 grid grid-cols-3 gap-2">
        {increments.map((i) => <button key={i} type="button" role="radio" aria-checked={pick === i} onClick={() => setPick(i)} className={cn("min-h-11 rounded-md border-2 text-sm font-semibold tabular-nums", pick === i ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:border-foreground", focus)}>+{money(currency, i)}</button>)}
      </div>
      <button type="button" disabled={next === null} onClick={() => { if (next !== null) { onPlaceBid?.(next); setPick(null); } }} className={cn("mt-3 min-h-12 w-full rounded-md border-2 border-foreground bg-foreground text-base font-semibold text-background disabled:border-border disabled:bg-transparent disabled:text-muted-foreground", focus)}>{next === null ? "Pick an increment" : `Place bid ${money(currency, next)}`}</button>
    </div>
  );
});
BidIncrementPanel.displayName = "BidIncrementPanel";

export { BidIncrementPanel };
