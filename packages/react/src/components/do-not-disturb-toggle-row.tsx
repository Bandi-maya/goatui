"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DoNotDisturbToggleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  room?: string;
  on?: boolean;
  onOnChange?: (on: boolean) => void;
}

/** Do not disturb toggle row: the room sign, with a note that housekeeping skips the room while it is on. */
export const DoNotDisturbToggleRow = React.forwardRef<HTMLDivElement, DoNotDisturbToggleRowProps>(function DoNotDisturbToggleRow(
  { className, room = "Room 512", on = false, onOnChange, ...props }, ref
) {
  const [v, setV] = React.useState(on);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{room}</p>
        <p className="break-words text-xs text-muted-foreground">{v ? "Housekeeping will skip this room" : "Housekeeping may knock for the daily clean"}</p>
      </div>
      <button type="button" role="switch" aria-checked={v} aria-label={`Do not disturb, ${room}`} onClick={() => { setV(!v); onOnChange?.(!v); }} className={cn("relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-150 ease-out motion-reduce:transition-none", v ? "border-destructive/40 bg-destructive" : "border-border bg-muted", FOCUS_RING)}>
        <span className={cn("absolute top-0.5 rounded-full bg-background transition-all duration-150 ease-out motion-reduce:transition-none", v ? "left-5" : "left-0.5")} style={{ height: 18, width: 18 }} />
      </button>
    </div>
  );
});
