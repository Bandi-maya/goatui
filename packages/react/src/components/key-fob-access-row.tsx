"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface KeyFobAccessRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  fob?: string;
  doors?: string;
  active?: boolean;
  onActiveChange?: (active: boolean) => void;
}

/** Key fob access row: a fob, the doors it opens, and an active or deactivated switch. */
export const KeyFobAccessRow = React.forwardRef<HTMLDivElement, KeyFobAccessRowProps>(function KeyFobAccessRow(
  { className, fob = "Fob 0417, Flat 4B", doors = "Main entrance, gym, rooftop terrace", active = true, onActiveChange, ...props }, ref
) {
  const [on, setOn] = React.useState(active);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", on ? "text-foreground" : "text-muted-foreground")}>{fob}</p>
        <p className="break-words text-xs text-muted-foreground">{doors}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onActiveChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive", FOCUS_RING)}>{on ? "Active" : "Deactivated"}</button>
    </div>
  );
});
