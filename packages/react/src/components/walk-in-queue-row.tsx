"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface WalkInQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  partyName?: string;
  partySize?: number;
  quotedMinutes?: number;
  waitedMinutes?: number;
  onNotify?: () => void;
}

/** Walk-in queue row: waiting party, quoted wait and notify action. */
export const WalkInQueueRow = React.forwardRef<HTMLDivElement, WalkInQueueRowProps>(function WalkInQueueRow(
  { className, partyName = "Fernandes", partySize = 4, quotedMinutes = 25, waitedMinutes = 18, onNotify, ...props }, ref
) {
  const late = waitedMinutes > quotedMinutes;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-bold tabular-nums text-foreground" aria-hidden="true">
        {partySize}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{partyName} <span className="font-normal text-muted-foreground">· party of {partySize}</span></p>
        <p className="break-words text-xs text-muted-foreground">
          quoted {quotedMinutes} min · waited <span className={cn("font-medium tabular-nums", late ? "text-destructive" : "text-foreground")}>{waitedMinutes} min</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onNotify}
        className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}
      >
        Notify
      </button>
    </div>
  );
});
