"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ApresMeetupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  venue?: string;
  time?: string;
  going?: number;
  joined?: boolean;
  onJoinChange?: (joined: boolean) => void;
}

/** Apres meetup row: where and when the group meets after skiing, with a join toggle. */
export const ApresMeetupRow = React.forwardRef<HTMLDivElement, ApresMeetupRowProps>(function ApresMeetupRow(
  { className, venue = "The Fireside Lodge terrace", time = "4:30 PM", going = 6, joined = false, onJoinChange, ...props }, ref
) {
  const [on, setOn] = React.useState(joined);
  const count = going + (on && !joined ? 1 : 0) - (!on && joined ? 1 : 0);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{venue}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{time} · {count} going</p>
      </div>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => { setOn(!on); onJoinChange?.(!on); }}
        className={cn(
          "shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
          on ? "border-success/40 bg-success/10 text-success" : "border-primary bg-primary/10 text-primary",
          FOCUS_RING
        )}
      >
        {on ? "Going" : "I'm in"}
      </button>
    </div>
  );
});
