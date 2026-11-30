"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface WaitTimeEstimateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  restaurant?: string;
  /** Current quoted wait in minutes. */
  waitMinutes?: number;
  /** Parties ahead of you on the list. */
  partiesAhead?: number;
  partySize?: number;
  onJoinWaitlist?: () => void;
}

/** Wait time estimate: quoted wait for a walk-in party with a join-waitlist action. */
export const WaitTimeEstimate = React.forwardRef<HTMLDivElement, WaitTimeEstimateProps>(function WaitTimeEstimate(
  { className, restaurant, waitMinutes, partiesAhead, partySize, onJoinWaitlist, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 text-center text-card-foreground", className)} {...props}>
      {restaurant && <p className="truncate text-sm font-medium text-muted-foreground">{restaurant}</p>}
      <p className="mt-1 text-3xl font-bold tabular-nums text-foreground">
        {waitMinutes != null ? `~${waitMinutes}` : "—"}
        {waitMinutes != null && <span className="text-base font-medium text-muted-foreground"> min</span>}
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {partySize != null && `for ${partySize} ${partySize === 1 ? "guest" : "guests"}`}
        {partiesAhead != null && partiesAhead > 0 && ` · ${partiesAhead} ${partiesAhead === 1 ? "party" : "parties"} ahead`}
      </p>
      {onJoinWaitlist && (
        <button
          type="button"
          onClick={onJoinWaitlist}
          className={cn("mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)}
        >
          Join waitlist
        </button>
      )}
    </div>
  );
});
