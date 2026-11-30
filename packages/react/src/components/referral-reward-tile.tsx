"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Readers bring readers. Reward the ones who do. */
export interface ReferralRewardTileProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
  referrals?: number;
  needed?: number;
  rewardLabel?: string;
  onCopy?: () => void;
}

export const ReferralRewardTile = React.forwardRef<HTMLDivElement, ReferralRewardTileProps>(
  function ReferralRewardTile(
    {
      className,
      referrals = 3,
      needed = 5,
      rewardLabel = "one free month",
      onCopy,
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);
    const pct = needed > 0 ? Math.min(100, Math.round((referrals / needed) * 100)) : 0;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Referral reward</p>
        <p role="status" aria-live="polite" className="mt-1 text-sm tabular-nums text-foreground">
          {referrals} of {needed} referrals to {rewardLabel}
        </p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Referrals ${pct} percent`}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        <button
          type="button"
          onClick={() => {
            try {
              void navigator.clipboard?.writeText("https://example.com/r/sample");
            } catch {
              /* clipboard unavailable */
            }
            setCopied(true);
            onCopy?.();
          }}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
        >
          {copied ? "Copied" : "Copy referral link"}
        </button>
        <p className="mt-2 text-xs text-muted-foreground">
          {copied ? "Link copied. It credits you automatically." : `${needed - referrals} more to go.`}
        </p>
      </div>
    );
  }
);

export default ReferralRewardTile;
