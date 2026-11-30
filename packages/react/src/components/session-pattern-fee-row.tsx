"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SessionPatternFeeRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onSelect"> {
  pattern?: string;
  days?: string;
  fee?: string;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Session pattern and fee row: a weekly attendance pattern with the days and the monthly fee. Selectable. */
export const SessionPatternFeeRow = React.forwardRef<HTMLButtonElement, SessionPatternFeeRowProps>(function SessionPatternFeeRow(
  { className, pattern = "Three full days", days = "Monday, Tuesday and Thursday, 8 AM to 6 PM", fee = "$1,240 a month", selected = false, onSelectedChange, onClick, ...props }, ref
) {
  const [on, setOn] = React.useState(selected);
  return (
    <button ref={ref} type="button" aria-pressed={on} onClick={(e) => { setOn(!on); onSelectedChange?.(!on); onClick?.(e); }} className={cn("flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING, className)} {...props}>
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium text-foreground">{pattern}</span>
        <span className="block break-words text-xs text-muted-foreground">{days}</span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{fee}</span>
    </button>
  );
});
