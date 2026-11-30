"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, clock, pillButton } from "../lib/game-utils";

export interface MatchmakingQueueCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  mode: string;
  state: "idle" | "searching" | "found";
  /** Seconds spent searching. */
  elapsedSeconds?: number;
  /** For example "About 0:45". */
  estimate?: string;
  onStart?: () => void;
  onCancel?: () => void;
  onAccept?: () => void;
}

/** Queue status. The parent owns the state and the timer, so the card never runs a clock of its own. */
const MatchmakingQueueCard = React.forwardRef<HTMLDivElement, MatchmakingQueueCardProps>(({ mode, state, elapsedSeconds = 0, estimate, onStart, onCancel, onAccept, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
    <span className="text-xs text-muted-foreground">{mode}</span>
    <div role="status" className="text-lg font-bold">{state === "idle" ? "Ready to queue" : state === "searching" ? `Searching · ${clock(elapsedSeconds)}` : "Match found"}</div>
    {state === "searching" && estimate ? <span className="text-xs text-muted-foreground">Estimated wait: {estimate}</span> : null}
    <div className="mt-3 flex gap-2">
      {state === "idle" ? <button type="button" onClick={onStart} className={cn(pillButton, "flex-1 bg-primary text-primary-foreground")}>Find match</button> : null}
      {state === "searching" ? <button type="button" onClick={onCancel} className={cn(pillButton, "flex-1 bg-secondary text-secondary-foreground")}>Cancel search</button> : null}
      {state === "found" ? <><button type="button" onClick={onAccept} className={cn(pillButton, "flex-1 bg-primary text-primary-foreground")}>Accept</button><button type="button" onClick={onCancel} className={cn(pillButton, "flex-1 bg-secondary text-secondary-foreground")}>Decline</button></> : null}
    </div>
  </div>
));
MatchmakingQueueCard.displayName = "MatchmakingQueueCard";

export { MatchmakingQueueCard };
