"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RewardRedeemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Reward name. */
  reward: string;
  /** Stars it costs. */
  cost: number;
  /** Stars you have. */
  balance: number;
  redeemed?: boolean;
  onRedeem?: () => void;
}

/** A reward redeem row. The reward and its star cost, and a Redeem button that is switched off when you are short, with the shortfall in words (Need 3 more stars). Redeemed shows a tick. */
const RewardRedeemRow = React.forwardRef<HTMLDivElement, RewardRedeemRowProps>(({ reward, cost, balance, redeemed, onRedeem, className, ...props }, ref) => {
  const short = Math.max(0, cost - balance);
  return (
    <div ref={ref} className={cn("flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{reward}</p>
        <p className="text-xs text-muted-foreground">{redeemed ? "Redeemed" : short > 0 ? `Need ${short} more ${short === 1 ? "star" : "stars"}` : "You have enough stars"}</p>
      </div>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{cost} stars</span>
      {redeemed ? <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-background"><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg></span> : <button type="button" disabled={short > 0} onClick={onRedeem} className="shrink-0 inline-flex min-h-9 items-center justify-center rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Redeem</button>}
    </div>
  );
});
RewardRedeemRow.displayName = "RewardRedeemRow";

export { RewardRedeemRow };
