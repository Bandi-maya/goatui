"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickupSlotRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Window text, for example 9:00 to 9:30. */
  window: string;
  /** Orders still allowed in this window. */
  left: number;
  chosen?: boolean;
}

/** A pickup time slot row as one radio button. The window, and how many places are left in words: Plenty of room, N left, or Full. Full slots are disabled. The chosen slot has a tick and a heavy border. */
const PickupSlotRow = React.forwardRef<HTMLButtonElement, PickupSlotRowProps>(({ window, left, chosen, className, ...props }, ref) => {
  const full = left <= 0;
  return (
    <button ref={ref} type="button" role="radio" aria-checked={!!chosen} disabled={full} className={cn("flex min-h-12 w-full items-center gap-3 rounded-md border-2 px-3 py-2 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed", chosen ? "border-foreground bg-card" : full ? "border-dashed border-border text-muted-foreground" : "border-border bg-card hover:bg-muted", className)} {...props}>
      <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground", chosen && "bg-foreground text-background")}>{chosen && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
      <span className={cn("flex-1 text-sm font-semibold tabular-nums", full ? "line-through" : "text-foreground")}>{window}</span>
      <span className="text-xs font-semibold text-foreground">{full ? "Full" : left <= 3 ? `${left} left` : "Plenty of room"}</span>
    </button>
  );
});
PickupSlotRow.displayName = "PickupSlotRow";

export { PickupSlotRow };
