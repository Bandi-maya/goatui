"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LiftOffer {
  driver: string;
  seats: number;
  leaving: string;
}

/** Drivers and spare seats for the away trip. */
export interface LiftShareRowProps extends React.HTMLAttributes<HTMLDivElement> {
  opponent?: string;
  offers?: LiftOffer[];
}

export const LiftShareRow = React.forwardRef<HTMLDivElement, LiftShareRowProps>(
  function LiftShareRow(
    {
      className,
      opponent = "Bredon Victoria",
      offers = [
        { driver: "Dave", seats: 3, leaving: "leaves the club at 12:45" },
        { driver: "Sanjay", seats: 2, leaving: "picks up on the north side" },
        { driver: "Tommo", seats: 1, leaving: "one seat, boot's full of kit" },
      ],
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Lift share</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            away at {opponent}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Away days work because we share the driving. Grab a seat:</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {offers.map((o, i) => (
            <button
              key={o.driver}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {o.driver} ({o.seats} {o.seats === 1 ? "seat" : "seats"})
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Petrol money is a fiver each, sorted in the car, never on the app."
            : offers[picked].driver + " it is: " + offers[picked].leaving + "."}
        </p>
      </div>
    );
  }
);

export default LiftShareRow;
