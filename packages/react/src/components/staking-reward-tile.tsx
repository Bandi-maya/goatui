"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { SparklesIcon } from "../lib/icons";

export interface StakingRewardTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClaim" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  asset?: string;
  stakedLabel?: string;
  apyLabel?: string;
  pendingLabel?: string;
  nextPayoutLabel?: string;
  claimed?: boolean;
  onClaim?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const StakingRewardTile = React.forwardRef<HTMLDivElement, StakingRewardTileProps>(
  ({ asset = "ETH", stakedLabel = "1.25 ETH staked", apyLabel = "4.2% APY", pendingLabel = "0.0042 ETH", nextPayoutLabel = "Payout in 2d 4h", claimed = false, onClaim, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [isClaimed, setIsClaimed] = React.useState(claimed);

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[240px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <SparklesIcon className="h-4.5 w-4.5" />
          </span>
          <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold text-success">{apyLabel}</span>
        </div>
        <span className="mt-2 block text-[11px] text-muted-foreground">{stakedLabel}</span>
        <span className="block text-sm font-semibold">{asset} staking</span>
        <div className="mt-3 rounded-xl bg-muted p-2.5">
          <span className="block text-[10px] text-muted-foreground">Pending rewards</span>
          <motion.span
            key={isClaimed ? "claimed" : "pending"}
            initial={reduce ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="block text-lg font-bold tabular-nums"
          >
            {isClaimed ? "0" : pendingLabel}
          </motion.span>
          <span className="text-[10px] text-muted-foreground">{isClaimed ? "Rewards claimed" : nextPayoutLabel}</span>
        </div>
        <Button
          size="sm"
          className="mt-3 w-full"
          disabled={isClaimed}
          onClick={() => {
            setIsClaimed(true);
            onClaim?.();
          }}
        >
          {isClaimed ? "Claimed" : `Claim rewards`}
        </Button>
      </div>
    );
  }
);
StakingRewardTile.displayName = "StakingRewardTile";

export { StakingRewardTile };
