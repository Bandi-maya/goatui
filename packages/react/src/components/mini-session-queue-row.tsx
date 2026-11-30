"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type MiniQueueState = "waiting" | "next" | "in-studio";

export interface MiniSessionQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  position?: number;
  family?: string;
  state?: MiniQueueState;
  minutesUntil?: number;
}

const LABEL: Record<MiniQueueState, string> = { waiting: "Waiting", next: "You are next", "in-studio": "In the studio" };
const TONE: Record<MiniQueueState, string> = {
  waiting: "border-border bg-muted text-muted-foreground",
  next: "border-warning/40 bg-warning/10 text-warning",
  "in-studio": "border-success/40 bg-success/10 text-success",
};

/** Mini session queue row: a family in the mini session line, their place and how long until they are called. */
export const MiniSessionQueueRow = React.forwardRef<HTMLDivElement, MiniSessionQueueRowProps>(function MiniSessionQueueRow(
  { className, position = 4, family = "The Rao family", state = "waiting", minutesUntil = 35, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md border border-border bg-muted px-1.5 text-sm font-bold tabular-nums text-foreground" aria-label={`Position ${position}`}>{position}</span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{family}</p>
        {state === "waiting" ? <p className="text-xs tabular-nums text-muted-foreground">About {minutesUntil} min</p> : null}
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
    </div>
  );
});
