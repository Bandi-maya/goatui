"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Loyalty stamp grid with a reward line when full. */
export interface LoyaltyStampsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  restaurant?: string;
  stamps?: number;
  stampsToReward?: number;
  rewardLabel?: string;
}

export const LoyaltyStampsCard = React.forwardRef<HTMLDivElement, LoyaltyStampsCardProps>(
  function LoyaltyStampsCard(
    {
      className,
      restaurant = "Dakshin House",
      stamps = 8,
      stampsToReward = 10,
      rewardLabel = "Free filter coffee + dessert",
      ...props
    },
    ref
  ) {
    const complete = stamps >= stampsToReward;
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="truncate font-serif text-lg text-foreground">{restaurant}</h4>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
            {stamps}/{stampsToReward} stamps
          </span>
        </div>
        <div
          role="img"
          aria-label={`${stamps} of ${stampsToReward} stamps collected`}
          className="mt-3 grid grid-cols-5 gap-2"
        >
          {Array.from({ length: stampsToReward }, (_, i) => (
            <span
              key={i}
              className={cn(
                "flex h-9 items-center justify-center rounded-md border",
                i < stamps
                  ? "border-primary bg-primary/10"
                  : "border-dashed border-border"
              )}
            >
              {i < stamps && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 text-primary"
                >
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
              )}
            </span>
          ))}
        </div>
        <p className={cn("mt-3 text-xs", complete ? "font-medium text-success" : "text-muted-foreground")}>
          {complete
            ? `Reward unlocked: ${rewardLabel}`
            : `${stampsToReward - stamps} more visit${stampsToReward - stamps === 1 ? "" : "s"} to unlock: ${rewardLabel}`}
        </p>
      </div>
    );
  }
);

export default LoyaltyStampsCard;
