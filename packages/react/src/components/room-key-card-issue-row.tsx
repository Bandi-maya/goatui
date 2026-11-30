"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface RoomKeyCardIssueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  room?: string;
  guest?: string;
  issued?: number;
  limit?: number;
  onIssue?: () => void;
}

/** Room key card issue row: how many key cards are issued for a room and a button to cut another. */
export const RoomKeyCardIssueRow = React.forwardRef<HTMLDivElement, RoomKeyCardIssueRowProps>(function RoomKeyCardIssueRow(
  { className, room = "Room 512", guest = "Meera Rao and one companion", issued = 1, limit = 2, onIssue, ...props }, ref
) {
  const atLimit = issued >= limit;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{room}</p>
        <p className="break-words text-xs text-muted-foreground">{guest}</p>
        <p className={cn("text-xs tabular-nums", atLimit ? "text-warning" : "text-muted-foreground")}>{issued} of {limit} cards issued</p>
      </div>
      <button type="button" disabled={atLimit} onClick={onIssue} className={cn("shrink-0 rounded-md border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}>Issue card</button>
    </div>
  );
});
