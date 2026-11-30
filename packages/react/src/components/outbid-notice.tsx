"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OutbidNoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lot: string;
  /** The bid that now leads. */
  newBid: number;
  /** Your last bid. */
  yourBid: number;
  currency?: string;
  /** Minimum next bid, used on the Bid again button. */
  nextMin: number;
  onBidAgain?: (amount: number) => void;
  onDismiss?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** An alert that someone outbid you. A thick border and a mark, the lot, the new leading bid against yours, a Bid again button with the minimum, and Dismiss. It is a live alert region so a screen reader hears it. */
const OutbidNotice = React.forwardRef<HTMLDivElement, OutbidNoticeProps>(({ lot, newBid, yourBid, currency = "$", nextMin, onBidAgain, onDismiss, className, ...props }, ref) => {
  const [gone, setGone] = React.useState(false);
  if (gone) return null;
  const f = (n: number) => `${currency}${n.toLocaleString("en-US")}`;
  return (
    <div ref={ref} role="alert" className={cn("w-full max-w-md rounded-md border-2 border-foreground bg-card p-3", className)} {...props}>
      <div className="flex items-start gap-2">
        <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-foreground text-xs font-semibold text-background">!</span>
        <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">You were outbid on {lot}</p><p className="text-sm text-foreground">New high bid {f(newBid)}. Yours was {f(yourBid)}.</p></div>
      </div>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => onBidAgain?.(nextMin)} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Bid again {f(nextMin)}</button>
        <button type="button" onClick={() => { setGone(true); onDismiss?.(); }} className={cn("min-h-10 rounded-md border-2 border-border px-3 text-sm font-semibold text-foreground", focus)}>Dismiss</button>
      </div>
    </div>
  );
});
OutbidNotice.displayName = "OutbidNotice";

export { OutbidNotice };
