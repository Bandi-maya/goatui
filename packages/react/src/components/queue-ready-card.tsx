"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface QueueReadyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  game?: string;
  mode?: string;
  /** Seconds left to accept. */
  secondsLeft?: number;
  onAccept?: () => void;
  onDecline?: () => void;
}

/** Queue timer ready check card: match found with accept countdown. */
export const QueueReadyCard = React.forwardRef<HTMLDivElement, QueueReadyCardProps>(function QueueReadyCard(
  { className, game = "Valorant", mode = "Ranked", secondsLeft = 8, onAccept, onDecline, ...props }, ref
) {
  return (
    <div ref={ref} role="alert" className={cn("w-full max-w-xs rounded-xl border-2 border-primary bg-card p-4 text-center", className)} {...props}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{game} &middot; {mode}</p>
      <p className="mt-1 text-lg font-semibold text-foreground">Match found</p>
      <div className="mx-auto mt-2 flex size-14 items-center justify-center rounded-full border-4 border-primary/20">
        <span className="text-xl font-bold tabular-nums text-primary" aria-label={`${secondsLeft} seconds to accept`}>{secondsLeft}</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={onAccept} className={cn("flex-1 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          Accept
        </button>
        <button type="button" onClick={onDecline} className={cn("flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          Decline
        </button>
      </div>
    </div>
  );
});
