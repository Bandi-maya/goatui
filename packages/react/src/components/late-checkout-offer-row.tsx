"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LateCheckoutOfferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  until?: string;
  fee?: string;
  accepted?: boolean;
  onAcceptedChange?: (accepted: boolean) => void;
}

/** Late checkout offer row: a later checkout time for a fee, with an accept toggle. */
export const LateCheckoutOfferRow = React.forwardRef<HTMLDivElement, LateCheckoutOfferRowProps>(function LateCheckoutOfferRow(
  { className, until = "Stay until 2 PM", fee = "$25 added to your bill", accepted = false, onAcceptedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(accepted);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{until}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">{fee}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onAcceptedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary", FOCUS_RING)}>{on ? "Accepted" : "Accept"}</button>
    </div>
  );
});
