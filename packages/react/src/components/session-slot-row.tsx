"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export type SessionSlotState = "open" | "held" | "booked";

export interface SessionSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  day?: string;
  time?: string;
  duration?: string;
  state?: SessionSlotState;
  onBook?: () => void;
}

const LABEL: Record<SessionSlotState, string> = { open: "Open", held: "Held for you", booked: "Booked" };
const TONE: Record<SessionSlotState, string> = {
  open: "border-success/40 bg-success/10 text-success",
  held: "border-warning/40 bg-warning/10 text-warning",
  booked: "border-border bg-muted text-muted-foreground",
};

/** Session slot row: a portrait session time with its length and whether it can still be booked. */
export const SessionSlotRow = React.forwardRef<HTMLDivElement, SessionSlotRowProps>(function SessionSlotRow(
  { className, day = "Saturday 6 Dec", time = "10:00 AM", duration = "60 min in studio", state = "open", onBook, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{day}, <span className="tabular-nums">{time}</span></p>
        <p className="break-words text-xs text-muted-foreground">{duration}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[state])}>{LABEL[state]}</span>
      {state === "open" ? <button type="button" onClick={onBook} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Book</button> : null}
    </div>
  );
});
