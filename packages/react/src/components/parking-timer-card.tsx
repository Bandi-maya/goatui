"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ParkingTimerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onEnd"> {
  location?: string;
  startedAt?: string;
  endsAt?: string;
  minutesLeft?: number;
  costSoFar?: string;
  onExtend?: () => void;
}

/** Parking timer card: spot, countdown, cost so far and an extend action. */
export const ParkingTimerCard = React.forwardRef<HTMLDivElement, ParkingTimerCardProps>(function ParkingTimerCard(
  { className, location = "Phoenix Mall, B2, slot 214", startedAt = "6:40 PM", endsAt = "8:40 PM", minutesLeft = 74, costSoFar = "Rs 40", onExtend, ...props }, ref
) {
  const low = minutesLeft <= 15;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-xs text-muted-foreground">{location}</p>
      <p className={cn("mt-1 text-3xl font-semibold tabular-nums", low ? "text-destructive" : "text-foreground")}>
        {Math.floor(minutesLeft / 60)}:{String(minutesLeft % 60).padStart(2, "0")}
        <span className="ml-1 text-sm font-normal text-muted-foreground">left</span>
      </p>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{startedAt} - {endsAt} · {costSoFar} so far</p>
      {onExtend && (
        <button type="button" onClick={onExtend} className={cn("mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          Extend parking
        </button>
      )}
    </div>
  );
});
