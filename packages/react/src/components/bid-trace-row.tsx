"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BidTraceRowProps extends React.HTMLAttributes<HTMLLIElement> {
  /** Bidder paddle or alias, fictional. */
  bidder: string;
  amount: number;
  /** When it was placed, as text such as 2 min ago. */
  when: string;
  channel?: "online" | "phone" | "room" | "proxy";
  /** Highest bid so far. */
  leading?: boolean;
  /** This is your bid. */
  mine?: boolean;
  currency?: string;
}

const CH: Record<string, string> = { online: "Online", phone: "Phone", room: "In room", proxy: "Proxy" };

/** One bid in a history list. Amount, bidder, channel and time. The leading bid carries the word Leading with a filled marker, and your own bids say You, so the row works in greyscale. */
const BidTraceRow = React.forwardRef<HTMLLIElement, BidTraceRowProps>(({ bidder, amount, when, channel = "online", leading, mine, currency = "$", className, ...props }, ref) => (
  <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
    <span aria-hidden className={cn("h-3 w-3 shrink-0 rounded-sm border-2 border-foreground", leading && "bg-foreground")} />
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{mine ? "You" : bidder}{leading && <span className="ml-2 text-xs font-normal">Leading</span>}</p>
      <p className="text-xs text-muted-foreground">{CH[channel]}, {when}</p>
    </div>
    <p className="shrink-0 text-base font-semibold tabular-nums text-foreground">{currency}{amount.toLocaleString("en-US")}</p>
  </li>
));
BidTraceRow.displayName = "BidTraceRow";

export { BidTraceRow };
