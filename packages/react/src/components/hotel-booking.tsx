"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useTilt } from "../lib/card-motion";

export interface HotelBookingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  location: string;
  score?: string;
  /** Check-in label, for example "Thu 12 Dec". */
  checkIn: string;
  /** Returns the check-out label for a given number of nights. */
  checkOut: (nights: number) => string;
  /** Price for one night as a number. */
  nightlyRate: number;
  formatPrice?: (total: number) => string;
  minNights?: number;
  maxNights?: number;
  nights?: number;
  defaultNights?: number;
  onNightsChange?: (nights: number) => void;
  reserveLabel?: string;
  onReserve?: (nights: number) => void;
}

const step =
  "grid size-11 place-items-center rounded-full border border-border text-lg transition-transform active:scale-[0.96] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** A stay card whose night stepper reprices live. */
const HotelBooking = React.forwardRef<HTMLDivElement, HotelBookingProps>(
  (
    { name, location, score, checkIn, checkOut, nightlyRate, formatPrice = (n) => n.toLocaleString(), minNights = 1, maxNights = 7, nights, defaultNights = 3, onNightsChange, reserveLabel = "Reserve", onReserve, className, ...props },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultNights);
    const n = Math.min(maxNights, Math.max(minNights, nights ?? inner));
    const tilt = useTilt(5, 1.01);
    const set = (v: number) => {
      const next = Math.min(maxNights, Math.max(minNights, v));
      if (nights === undefined) setInner(next);
      onNightsChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-[340px]", className)} {...tilt.handlers} {...props}>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md" style={tilt.tiltStyle}>
          <div aria-hidden="true" className="relative h-32 bg-primary/15">
            {score ? <span className="absolute bottom-3 left-3 rounded bg-card px-2 py-0.5 text-[11px] font-semibold">{score}</span> : null}
          </div>
          <div className="flex flex-col gap-3 p-4">
            <div>
              <strong className="block text-lg leading-tight">{name}</strong>
              <span className="text-xs text-muted-foreground">{location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span>{checkIn}</span>
              <span aria-hidden="true" className="text-muted-foreground">to</span>
              <span>{checkOut(n)}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2" role="group" aria-label="Nights">
                <button type="button" aria-label="One night fewer" className={step} disabled={n <= minNights} onClick={() => set(n - 1)}>−</button>
                <span className="min-w-16 text-center text-sm font-medium tabular-nums">{n} night{n > 1 ? "s" : ""}</span>
                <button type="button" aria-label="One night more" className={step} disabled={n >= maxNights} onClick={() => set(n + 1)}>+</button>
              </div>
              <div className="text-right">
                <strong className="block tabular-nums" aria-live="polite">{formatPrice(n * nightlyRate)}</strong>
                <span className="text-[11px] text-muted-foreground">incl. taxes</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onReserve?.(n)}
              className="min-h-11 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {reserveLabel}
            </button>
          </div>
          <i aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={tilt.glareStyle} />
        </div>
      </div>
    );
  }
);
HotelBooking.displayName = "HotelBooking";

export { HotelBooking };
