"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface WaitingListPlaceOfferRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  place?: string;
  start?: string;
  respondBy?: string;
  accepted?: boolean;
  onAccept?: () => void;
}

/** Waiting list place offer row: an offered place with its start date and reply deadline, and an accept button. */
export const WaitingListPlaceOfferRow = React.forwardRef<HTMLDivElement, WaitingListPlaceOfferRowProps>(function WaitingListPlaceOfferRow(
  { className, place = "Two days a week, Toddler room", start = "Starts Mon 5 Jan", respondBy = "Reply by Fri 12 Dec", accepted = false, onAccept, ...props }, ref
) {
  const [done, setDone] = React.useState(accepted);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{place}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{start}</p>
        <p className="break-words text-xs text-muted-foreground">{respondBy}</p>
      </div>
      {done ? (
        <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-success/40 bg-success/10 text-success")}>Accepted</span>
      ) : (
        <button type="button" onClick={() => { setDone(true); onAccept?.(); }} className={cn("shrink-0 rounded-md border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-150 ease-out motion-reduce:transition-none", FOCUS_RING)}>Accept</button>
      )}
    </div>
  );
});
