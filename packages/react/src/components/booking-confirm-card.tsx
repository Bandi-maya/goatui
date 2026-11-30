"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BookingConfirmCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  when?: string;
  with?: string;
  location?: string;
  reference?: string;
  notes?: string;
  onAddToCalendar?: () => void;
  onReschedule?: () => void;
  onCancelBooking?: () => void;
  addLabel?: string;
  rescheduleLabel?: string;
  cancelLabel?: string;
}

/** Post-booking confirmation card with reference number and follow-up actions. */
export const BookingConfirmCard = React.forwardRef<HTMLDivElement, BookingConfirmCardProps>(function BookingConfirmCard(
  { className, title = "You're booked", when, with: withWho, location, reference, notes, onAddToCalendar, onReschedule, onCancelBooking, addLabel = "Add to calendar", rescheduleLabel = "Reschedule", cancelLabel = "Cancel booking", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-6 text-center text-card-foreground", className)} {...props}>
      <span aria-hidden className="mx-auto grid size-12 place-items-center rounded-full bg-success/15 text-success">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="size-6"><path d="M2.5 8.5l3.5 3.5 7.5-8" /></svg>
      </span>
      <h3 className="mt-3 text-lg font-semibold text-foreground">{title}</h3>
      <dl className="mt-4 space-y-1.5 text-sm">
        {when && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">When</dt><dd className="tabular-nums font-medium text-foreground">{when}</dd></div>}
        {withWho && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">With</dt><dd className="font-medium text-foreground">{withWho}</dd></div>}
        {location && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Where</dt><dd className="font-medium text-foreground text-right">{location}</dd></div>}
        {reference && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Reference</dt><dd className="font-medium tabular-nums text-foreground">{reference}</dd></div>}
      </dl>
      {notes && <p className="mt-3 text-xs text-muted-foreground">{notes}</p>}
      <div className="mt-5 grid gap-2">
        <button type="button" onClick={onAddToCalendar} className={cn("min-h-10 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          {addLabel}
        </button>
        <div className="flex gap-2">
          <button type="button" onClick={onReschedule} className={cn("min-h-10 flex-1 rounded-lg border border-border bg-background text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
            {rescheduleLabel}
          </button>
          <button type="button" onClick={onCancelBooking} className={cn("min-h-10 flex-1 rounded-lg border border-border bg-background text-sm font-medium text-destructive transition-colors hover:bg-destructive/10", FOCUS_RING)}>
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
});
