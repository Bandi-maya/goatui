"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";

export interface LoyaltyStampCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Program name, e.g. "Coffee club". */
  title?: string;
  totalStamps?: number;
  earnedStamps?: number;
  /** What a full card earns, e.g. "Free coffee". */
  rewardLabel?: string;
}

/** Loyalty stamp card: filled/empty stamp circles with a progress count and the reward. */
export const LoyaltyStampCard = React.forwardRef<HTMLDivElement, LoyaltyStampCardProps>(function LoyaltyStampCard(
  { className, title, totalStamps = 10, earnedStamps = 0, rewardLabel, ...props }, ref
) {
  const full = earnedStamps >= totalStamps;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {earnedStamps} of {totalStamps}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label={`${title ?? "Loyalty card"} progress`}
        aria-valuenow={earnedStamps}
        aria-valuemin={0}
        aria-valuemax={totalStamps}
        className="mt-3 flex flex-wrap gap-1.5"
      >
        {Array.from({ length: totalStamps }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              "flex size-6 items-center justify-center rounded-full border transition-colors duration-300 ease-out",
              i < earnedStamps ? "border-success bg-success text-success-foreground" : "border-dashed border-border bg-muted/50"
            )}
          >
            {i < earnedStamps && <TickIcon size={11} />}
          </span>
        ))}
      </div>
      {rewardLabel && (
        <p className={cn("mt-3 text-xs", full ? "font-semibold text-success" : "text-muted-foreground")}>
          {full ? `Reward ready: ${rewardLabel}` : `${totalStamps - earnedStamps} more for ${rewardLabel}`}
        </p>
      )}
    </div>
  );
});
