"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReservationCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  restaurant: string;
  cuisine?: string;
  rating?: string;
  dateLabel: string;
  mealLabel?: string;
  slots: readonly string[];
  minParty?: number;
  maxParty?: number;
  party?: number;
  defaultParty?: number;
  onPartyChange?: (party: number) => void;
  onRequest?: (booking: { party: number; slot: string }) => void;
}

const step =
  "grid size-11 place-items-center rounded-full border border-border text-lg transition-transform active:scale-[0.96] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Party stepper plus time slots. The request button stays off until a slot is picked. */
const ReservationCard = React.forwardRef<HTMLDivElement, ReservationCardProps>(
  ({ restaurant, cuisine, rating, dateLabel, mealLabel, slots, minParty = 1, maxParty = 8, party, defaultParty = 2, onPartyChange, onRequest, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultParty);
    const n = Math.min(maxParty, Math.max(minParty, party ?? inner));
    const [slot, setSlot] = React.useState<string | null>(null);
    const set = (v: number) => {
      const next = Math.min(maxParty, Math.max(minParty, v));
      if (party === undefined) setInner(next);
      onPartyChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-[340px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <strong className="block text-lg leading-tight">{restaurant}</strong>
            {cuisine ? <span className="text-xs text-muted-foreground">{cuisine}</span> : null}
          </div>
          {rating ? <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold">{rating}</span> : null}
        </div>
        <div className="mt-3 text-sm text-muted-foreground">{dateLabel}{mealLabel ? ` · ${mealLabel}` : ""}</div>
        <div className="mt-4 flex items-center gap-2" role="group" aria-label="Party size">
          <button type="button" aria-label="Fewer guests" className={step} disabled={n <= minParty} onClick={() => set(n - 1)}>−</button>
          <span className="min-w-20 text-center text-sm font-medium tabular-nums">{n} {n === 1 ? "guest" : "guests"}</span>
          <button type="button" aria-label="More guests" className={step} disabled={n >= maxParty} onClick={() => set(n + 1)}>+</button>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2" role="group" aria-label="Available times">
          {slots.map((s) => (
            <button
              type="button"
              key={s}
              aria-pressed={s === slot}
              onClick={() => setSlot(s)}
              className={cn(
                "min-h-11 rounded-lg border text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                s === slot ? "border-foreground bg-foreground text-background" : "border-border"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={slot === null}
          onClick={() => slot && onRequest?.({ party: n, slot })}
          className="mt-4 min-h-11 w-full rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {slot ? `Request table · ${slot}` : "Choose a time"}
        </button>
      </div>
    );
  }
);
ReservationCard.displayName = "ReservationCard";

export { ReservationCard };
