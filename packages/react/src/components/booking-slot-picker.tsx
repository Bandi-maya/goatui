"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ArrowLeftIcon, ArrowRightIcon, MONTHS_SHORT, WEEKDAYS_MIN, iso } from "../lib/date-shared";

export interface BookingDay {
  date: Date;
  slots: string[]; // e.g. ["09:00", "09:30"]
}

export interface BookingSlotPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: BookingDay[];
  /** Minutes per booking; shown in the summary. */
  durationMinutes?: number;
  timezoneLabel?: string;
  onSelect?: (date: Date, slot: string) => void;
  onConfirm?: (date: Date, slot: string) => void;
  confirmLabel?: string;
}

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** Booking flow slot picker: paged day columns with slot grids, summary and confirm. Distinct from AvailabilityPicker (single date strip + slots). */
export const BookingSlotPicker = React.forwardRef<HTMLDivElement, BookingSlotPickerProps>(function BookingSlotPicker(
  { className, days = [], durationMinutes = 30, timezoneLabel, onSelect, onConfirm, confirmLabel = "Confirm booking", ...props }, ref
) {
  const [page, setPage] = React.useState(0);
  const [sel, setSel] = React.useState<{ dateIso: string; slot: string } | null>(null);
  const perPage = 4;
  const pages = Math.max(1, Math.ceil(days.length / perPage));
  const visible = days.slice(page * perPage, page * perPage + perPage);

  const pick = (date: Date, slot: string) => {
    setSel({ dateIso: iso(date), slot });
    onSelect?.(date, slot);
  };

  const selDay = sel ? days.find((d) => iso(d.date) === sel.dateIso) : undefined;

  return (
    <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous days" disabled={page === 0} onClick={() => setPage((p) => Math.max(0, p - 1))} className={cn("rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}>
          <ArrowLeftIcon />
        </button>
        <p className="text-sm font-semibold text-foreground">
          {visible.length > 0 && `${visible[0].date.getDate()} ${MONTHS_SHORT[visible[0].date.getMonth()]} - ${visible[visible.length - 1].date.getDate()} ${MONTHS_SHORT[visible[visible.length - 1].date.getMonth()]}`}
          {timezoneLabel && <span className="ms-2 text-xs font-normal text-muted-foreground">{timezoneLabel}</span>}
        </p>
        <button type="button" aria-label="Next days" disabled={page >= pages - 1} onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} className={cn("rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}>
          <ArrowRightIcon />
        </button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {visible.map((day) => (
          <div key={iso(day.date)}>
            <p className="pb-2 text-center text-xs font-semibold text-foreground">
              {WEEKDAYS_MIN[day.date.getDay()]} <span className="tabular-nums">{day.date.getDate()}</span>
            </p>
            <div className="flex flex-col gap-1.5">
              {day.slots.length === 0 && <p className="py-2 text-center text-xs text-muted-foreground">No slots</p>}
              {day.slots.map((slot) => {
                const on = sel?.dateIso === iso(day.date) && sel.slot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(day.date, slot)}
                    className={cn(
                      "min-h-9 rounded-lg border text-sm font-medium tabular-nums transition-colors",
                      FOCUS_RING,
                      on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted"
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {sel && selDay && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{WEEKDAYS_MIN[selDay.date.getDay()]} {selDay.date.getDate()} {MONTHS_SHORT[selDay.date.getMonth()]}, {sel.slot}</span> &middot; {durationMinutes} min
          </p>
          {onConfirm && (
            <button type="button" onClick={() => onConfirm(selDay.date, sel.slot)} className={cn("rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
              {confirmLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
});
