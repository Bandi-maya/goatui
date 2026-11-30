"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Run dry: fuel brought to you. */
export interface FuelDeliveryRowProps extends React.HTMLAttributes<HTMLDivElement> {
  price?: string;
  litres?: string;
  fuels?: string[];
}

export const FuelDeliveryRow = React.forwardRef<HTMLDivElement, FuelDeliveryRowProps>(
  function FuelDeliveryRow(
    {
      className,
      price = "£30 plus the fuel",
      litres = "five litres",
      fuels = ["Petrol", "Diesel"],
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
          <p className="text-sm font-medium text-foreground">Fuel delivery</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {price}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          The gauge lied. We bring {litres} of the right fuel, enough to reach the nearest forecourt.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {fuels.map((f, i) => (
            <button
              key={f}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {fuels[picked]} noted. The van carries both, sealed and metered, so you pay the pump price for what's poured.
        </p>
      </div>
    );
  }
);

export default FuelDeliveryRow;
