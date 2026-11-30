"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

/** How many zones the pass covers, and what that costs. */
export interface FareZonePickerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  initialZones?: number;
  basePrice?: number;
  perZone?: number;
  maxZones?: number;
  onChange?: (zones: number, price: number) => void;
}

export const FareZonePickerRow = React.forwardRef<HTMLDivElement, FareZonePickerRowProps>(
  function FareZonePickerRow(
    {
      className,
      initialZones = 2,
      basePrice = 4.8,
      perZone = 1.3,
      maxZones = 6,
      onChange,
      ...props
    },
    ref
  ) {
    const [zones, setZones] = React.useState(initialZones);
    const price = basePrice + perZone * (zones - 1);
    const set = (z: number) => {
      const next = Math.min(maxZones, Math.max(1, z));
      setZones(next);
      onChange?.(next, basePrice + perZone * (next - 1));
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Fare zones</p>
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            aria-label="Fewer zones"
            onClick={() => set(zones - 1)}
            disabled={zones <= 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <MinusIcon className="h-3.5 w-3.5" />
          </button>
          <span role="status" aria-live="polite" className="min-w-20 text-center text-sm font-semibold tabular-nums text-foreground">
            Zones 1-{zones}
          </span>
          <button
            type="button"
            aria-label="More zones"
            onClick={() => set(zones + 1)}
            disabled={zones >= maxZones}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-transparent text-foreground transition-colors hover:bg-muted active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            <PlusIcon className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="mt-2 text-xs tabular-nums text-muted-foreground">
          ${price.toFixed(2)} a day, capped weekly too.
        </p>
      </div>
    );
  }
);

export default FareZonePickerRow;
