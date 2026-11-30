"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, CalendarIcon, GlobeIcon } from "../lib/icons";

export interface BookingDetails {
  service: string;
  staff: string;
  when: string;
  where: string;
  code: string;
}

export interface BookingConfirmedCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAdd"> {
  booking?: BookingDetails;
  onAdd?: (target: "google" | "ics") => void;
  onManage?: () => void;
}

const DEFAULT_BOOKING: BookingDetails = {
  service: "Signature haircut",
  staff: "with Arjun",
  when: "Fri 4 Dec, 2:30 PM",
  where: "Jubilee Hills studio",
  code: "BK-8H2K4",
};

const BookingConfirmedCard = React.forwardRef<HTMLDivElement, BookingConfirmedCardProps>(
  (
    { className, booking = DEFAULT_BOOKING, onAdd, onManage, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 text-center sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
        <CheckIcon className="h-5 w-5 text-success" aria-hidden />
      </span>
      <h3 className="mt-2 font-serif text-xl text-foreground">You're booked</h3>
      <p className="mt-1 text-sm text-foreground">
        {booking.service} <span className="text-muted-foreground">{booking.staff}</span>
      </p>
      <p className="text-xs text-muted-foreground">
        {booking.when} - {booking.where}
      </p>
      <p className="mt-2 inline-block rounded-md bg-muted px-2 py-1 font-mono text-xs tabular-nums text-foreground">
        {booking.code}
      </p>
      <div className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-border pt-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={() => onAdd?.("google")}
          className="flex items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <GlobeIcon className="h-3.5 w-3.5" aria-hidden />
          Add to Google Calendar
        </button>
        <button
          type="button"
          onClick={() => onAdd?.("ics")}
          className="flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
        >
          <CalendarIcon className="h-3.5 w-3.5" aria-hidden />
          Download .ics
        </button>
        <button
          type="button"
          onClick={onManage}
          className="rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted"
        >
          Manage booking
        </button>
      </div>
    </div>
  )
);
BookingConfirmedCard.displayName = "BookingConfirmedCard";

export { BookingConfirmedCard };
