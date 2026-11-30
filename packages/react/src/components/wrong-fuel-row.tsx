"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Wrong fuel in the tank: drain and flush. */
export interface WrongFuelRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  mixes?: string[];
  duration?: string;
}

export const WrongFuelRow = React.forwardRef<HTMLDivElement, WrongFuelRowProps>(
  function WrongFuelRow(
    {
      className,
      price = "£180",
      mixes = ["Petrol in a diesel", "Diesel in a petrol"],
      duration = "about an hour once the van arrives",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState(0);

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
          <p className="text-sm font-medium text-foreground">Wrong fuel</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price} all-in
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          It happens at forecourts every day. A full drain and flush takes {duration}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {mixes.map((m, i) => (
            <button
              key={m}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {m}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {mixes[picked]}: the tank is drained, the lines flushed, and you leave with ten litres of the right stuff.
        </p>
      </div>
    );
  }
);

export default WrongFuelRow;
