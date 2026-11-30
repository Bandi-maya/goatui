"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface PropRentalOptionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  prop?: string;
  fee?: string;
  available?: boolean;
  added?: boolean;
  onAddedChange?: (added: boolean) => void;
}

/** Prop rental option row: a studio prop or chair for the session with its fee and an add toggle. */
export const PropRentalOptionRow = React.forwardRef<HTMLDivElement, PropRentalOptionRowProps>(function PropRentalOptionRow(
  { className, prop = "Vintage wooden stool", fee = "$10", available = true, added = false, onAddedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(added);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{prop}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{available ? fee : "In use for another session"}</p>
      </div>
      <button type="button" disabled={!available} aria-pressed={on} onClick={() => { setOn(!on); onAddedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Added" : "Add"}</button>
    </div>
  );
});
