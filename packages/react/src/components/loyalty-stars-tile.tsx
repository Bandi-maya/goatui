"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LoyaltyStarsTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Stars collected towards the next reward. */
  stars: number;
  /** Stars needed for the reward. */
  goal: number;
  /** Reward name, for example a free drink. */
  reward: string;
}

/** A loyalty stars progress tile. One star per step, solid when collected and outlined when not, so it reads without colour. A line counts the stars and says how many are left, or that the reward is ready. */
const LoyaltyStarsTile = React.forwardRef<HTMLDivElement, LoyaltyStarsTileProps>(({ stars, goal, reward, className, ...props }, ref) => {
  const n = Math.max(0, Math.min(goal, Math.floor(stars)));
  const left = goal - n;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Loyalty stars</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{n} of {goal} stars</p>
      <div role="progressbar" aria-label="Stars to next reward" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={n} className="mt-3 flex flex-wrap gap-1">
        {Array.from({ length: goal }, (_, i) => (
          <svg key={i} aria-hidden viewBox="0 0 20 20" className="h-5 w-5 text-foreground" strokeWidth="1.6" strokeLinejoin="round" fill={i < n ? "currentColor" : "none"} stroke="currentColor"><path d="M10 2l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.4 5 17.2l1.2-5.6L2 7.8l5.6-.6z" /></svg>
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold text-foreground">{left === 0 ? `Reward ready: ${reward}` : `${left} ${left === 1 ? "star" : "stars"} to go for ${reward}`}</p>
    </div>
  );
});
LoyaltyStarsTile.displayName = "LoyaltyStarsTile";

export { LoyaltyStarsTile };
