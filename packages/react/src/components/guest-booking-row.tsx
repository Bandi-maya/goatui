"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface GuestBookingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  guest?: string;
  topic?: string;
  when?: string;
  confirmed?: boolean;
  onInvite?: () => void;
}

/** Guest booking row: a guest, their topic and slot, with an invite action until confirmed. */
export const GuestBookingRow = React.forwardRef<HTMLDivElement, GuestBookingRowProps>(function GuestBookingRow(
  { className, guest = "Dr. Priya Raman", topic = "Sleep and creative work", when = "Thu, 4 Dec, 5 PM", confirmed = false, onInvite, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{guest}</p>
        <p className="break-words text-xs text-muted-foreground">{topic} · {when}</p>
      </div>
      {confirmed ? (
        <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">Confirmed</span>
      ) : (
        <button type="button" onClick={onInvite} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>Send invite</button>
      )}
    </div>
  );
});
