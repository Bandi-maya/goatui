"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const DEFAULT_AMENITIES = [
  "Cafe",
  "Wi-Fi",
  "Restroom",
  "Canopy",
  "Seating",
  "Night lighting",
];

/** What is around the charger while you wait; save the useful ones for the trip note. */
export interface StationAmenitiesRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  stationName?: string;
  amenities?: string[];
  onToggle?: (amenity: string, marked: boolean) => void;
}

export const StationAmenitiesRow = React.forwardRef<HTMLDivElement, StationAmenitiesRowProps>(
  function StationAmenitiesRow(
    {
      className,
      stationName = "SampleCharge hub, ORR",
      amenities = DEFAULT_AMENITIES,
      onToggle,
      ...props
    },
    ref
  ) {
    const [marked, setMarked] = React.useState<string[]>([]);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="truncate text-sm font-medium text-foreground">{stationName}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          While you wait. Tap to pin a note for next time.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {amenities.map((amenity) => {
            const active = marked.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMarked((list) =>
                    active ? list.filter((a) => a !== amenity) : [...list, amenity]
                  );
                  onToggle?.(amenity, !active);
                }}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors",
                  active
                    ? "border-primary/60 bg-primary/10 font-medium text-primary"
                    : "border-border bg-transparent text-muted-foreground hover:border-primary/50"
                )}
              >
                {active ? <CheckIcon className="h-3 w-3" /> : null}
                {amenity}
              </button>
            );
          })}
        </div>
        {marked.length > 0 ? (
          <p role="status" className="mt-2 text-xs text-muted-foreground">
            Noted: {marked.join(", ")}.
          </p>
        ) : null}
      </div>
    );
  }
);

export default StationAmenitiesRow;
