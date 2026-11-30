"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface FriendsPlayingRowProps extends React.HTMLAttributes<HTMLDivElement> {
  friend?: string;
  game?: string;
  activity?: string;
  minutesIn?: number;
  onJoin?: () => void;
}

/** Friends playing now row: presence, current game and join action. */
export const FriendsPlayingRow = React.forwardRef<HTMLDivElement, FriendsPlayingRowProps>(function FriendsPlayingRow(
  { className, friend = "shroud", game = "Valorant", activity = "Ranked - in match", minutesIn = 12, onJoin, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="relative shrink-0">
        <InitialsAvatar name={friend} size={32} />
        <span aria-hidden className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-card bg-success" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{friend}</p>
        <p className="break-words text-xs text-muted-foreground">{game} &middot; {activity} &middot; {minutesIn}m</p>
      </div>
      <button type="button" onClick={onJoin} className={cn("shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20", FOCUS_RING)}>
        Join
      </button>
    </div>
  );
});
