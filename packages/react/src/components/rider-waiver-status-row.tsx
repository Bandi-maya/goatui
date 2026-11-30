"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RiderWaiverStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rider?: string;
  waiverSigned?: boolean;
  emergencyContact?: boolean;
  onSendLink?: () => void;
}

/** Rider waiver status row: whether a rider has signed the waiver and left an emergency contact. */
export const RiderWaiverStatusRow = React.forwardRef<HTMLDivElement, RiderWaiverStatusRowProps>(function RiderWaiverStatusRow(
  { className, rider = "Siddharth Jain", waiverSigned = false, emergencyContact = true, onSendLink, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rider}</p>
        <p className="break-words text-xs text-muted-foreground">{emergencyContact ? "Emergency contact on file" : "No emergency contact yet"}</p>
      </div>
      <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium", waiverSigned ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>{waiverSigned ? "Waiver signed" : "Waiver missing"}</span>
      {!waiverSigned && (
        <button type="button" onClick={onSendLink} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>Send link</button>
      )}
    </div>
  );
});
