"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TankHeaterWatt {
  label: string;
  note: string;
}

/** Heater wattage matched to the tank volume. */
export interface TankHeaterWattageRowProps extends React.HTMLAttributes<HTMLDivElement> {
  watts?: TankHeaterWatt[];
  /** Pre-picked wattage for demos; null starts unpicked. */
  initialWatt?: string | null;
}

export const TankHeaterWattageRow = React.forwardRef<HTMLDivElement, TankHeaterWattageRowProps>(
  function TankHeaterWattageRow(
    {
      className,
      watts = [
        { label: "50 W", note: "the 40 litre, snug in the corner" },
        { label: "100 W", note: "the 90 litre, with a guard for the plec" },
        { label: "200 W", note: "the 200 litre, one at each end" },
      ],
      initialWatt = "100 W",
      ...props
    },
    ref
  ) {
    const [watt, setWatt] = React.useState<string | null>(initialWatt);
    const current = watts.find((w) => w.label === watt);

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
          <p className="text-sm font-medium text-foreground">Heater wattage</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            a watt a litre
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Rough guide: a watt per litre, two small beat one big on the big tanks.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {watts.map((w) => (
            <button
              key={w.label}
              type="button"
              aria-pressed={watt === w.label}
              onClick={() => setWatt(w.label)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium tabular-nums transition-colors active:scale-[0.97] motion-reduce:transition-none",
                watt === w.label ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {w.label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? current.label + ": " + current.note + "." : "Pick a wattage for the tank size."}
        </p>
      </div>
    );
  }
);

export default TankHeaterWattageRow;
