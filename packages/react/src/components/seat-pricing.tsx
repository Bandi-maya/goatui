"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SeatBand {
  /** First seat in the band. */
  from: number;
  /** Last seat in the band. */
  to: number;
  /** Price per seat per month. */
  rate: number;
}

export interface SeatPricingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  bands: SeatBand[];
  /** Controlled seat count. */
  seats?: number;
  defaultSeats?: number;
  onSeatsChange?: (seats: number) => void;
  /** Currency symbol. */
  currency?: string;
  /** Slider label. */
  label?: string;
}

/** Volume pricing: a range input picks the team size, the matching band lights up and the monthly total updates. */
const SeatPricing = React.forwardRef<HTMLDivElement, SeatPricingProps>(
  ({ bands, seats, defaultSeats, onSeatsChange, currency = "$", label = "Team size", className, ...props }, ref) => {
    const min = bands[0]?.from ?? 1;
    const max = bands[bands.length - 1]?.to ?? 1;
    const [inner, setInner] = React.useState(Math.min(max, Math.max(min, defaultSeats ?? min)));
    const value = seats ?? inner;
    const index = Math.max(0, bands.findIndex((b) => value >= b.from && value <= b.to));
    const rate = bands[index]?.rate ?? 0;
    const id = React.useId();
    return (
      <div ref={ref} className={cn("grid gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground md:grid-cols-2", className)} {...props}>
        <ul className="grid content-start gap-2" aria-label="Rate bands">
          {bands.map((b, i) => (
            <li
              key={b.from}
              data-active={i === index}
              className={cn("flex justify-between rounded-md border px-3 py-2 text-sm tabular-nums transition-colors", i === index ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")}
            >
              <span>{b.from} to {b.to} seats</span>
              <b>{currency}{b.rate}</b>
            </li>
          ))}
        </ul>
        <div className="grid content-start gap-3">
          <label htmlFor={id} className="flex justify-between text-sm font-medium">
            {label}
            <b className="tabular-nums">{value} seats</b>
          </label>
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            value={value}
            aria-valuetext={`${value} seats`}
            className="w-full accent-[hsl(var(--goat-primary))]"
            onChange={(e) => {
              const n = Number(e.target.value);
              setInner(n);
              onSeatsChange?.(n);
            }}
          />
          <p className="flex items-baseline gap-1" data-total>
            <span className="text-4xl font-extrabold tabular-nums">{currency}{(value * rate).toLocaleString("en-US")}</span>
            <span className="text-sm text-muted-foreground">/ month</span>
          </p>
          <p className="text-sm text-muted-foreground tabular-nums">{currency}{rate} per seat</p>
        </div>
      </div>
    );
  }
);
SeatPricing.displayName = "SeatPricing";
export { SeatPricing };
