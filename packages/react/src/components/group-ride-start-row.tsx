"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface GroupRideStartRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  startTime?: string;
  meetingPoint?: string;
  distanceKm?: number;
  joined?: boolean;
  onJoin?: () => void;
}

/** Group ride start row: ride name, start time and meeting point with a join action. */
export const GroupRideStartRow = React.forwardRef<HTMLDivElement, GroupRideStartRowProps>(function GroupRideStartRow(
  { className, name = "Sunday coast loop", startTime = "6:30 AM", meetingPoint = "Lighthouse car park, north gate", distanceKm = 78, joined = false, onJoin, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-14 shrink-0 text-xs font-semibold tabular-nums text-foreground">{startTime}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{name} <span className="font-normal tabular-nums text-muted-foreground">· {distanceKm} km</span></p>
        <p className="break-words text-xs text-muted-foreground">{meetingPoint}</p>
      </div>
      <button
        type="button"
        onClick={onJoin}
        disabled={joined}
        aria-pressed={joined}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium", joined ? "cursor-default bg-success/10 text-success" : "bg-primary/10 text-primary hover:bg-primary/15", FOCUS_RING)}
      >
        {joined ? "Joined" : "Join ride"}
      </button>
    </div>
  );
});
