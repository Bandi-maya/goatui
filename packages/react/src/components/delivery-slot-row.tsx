"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface DeliverySlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  window?: string;
  fee?: string;
  full?: boolean;
  onChoose?: () => void;
}

/** Delivery slot row: a delivery window for the cake with its fee, or full. */
export const DeliverySlotRow = React.forwardRef<HTMLDivElement, DeliverySlotRowProps>(function DeliverySlotRow(
  { className, window: slot = "Sat 6 Dec, 11 AM to 1 PM", fee = "Delivery $12", full = false, onChoose, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{slot}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{full ? "No slots left" : fee}</p>
      </div>
      {full ? <span className="shrink-0 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">Full</span> : <button type="button" onClick={onChoose} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Choose</button>}
    </div>
  );
});
