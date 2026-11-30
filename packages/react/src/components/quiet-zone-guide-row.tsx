"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuietZone {
  place: string;
  level: string;
}

/** Which floors and rooms are quiet zones. */
export interface QuietZoneGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  zones?: QuietZone[];
  note?: string;
}

const DEFAULT_ZONES: QuietZone[] = [
  { place: "First floor reading room", level: "Silent study" },
  { place: "Ground floor window bays", level: "Quiet voices" },
  { place: "Children's corner", level: "Lively and welcome" },
];

export const QuietZoneGuideRow = React.forwardRef<HTMLDivElement, QuietZoneGuideRowProps>(
  function QuietZoneGuideRow(
    {
      className,
      zones = DEFAULT_ZONES,
      note = "Calls can be taken in the lobby by the main doors.",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Quiet zones</p>
        <div className="mt-2 space-y-1.5">
          {zones.map((zone) => (
            <button
              key={zone.place}
              type="button"
              aria-pressed={picked === zone.place}
              onClick={() => setPicked(zone.place)}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === zone.place ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span>{zone.place}</span>
              <span className={cn("text-xs", picked === zone.place ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {zone.level}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${picked}: ${zones.find((zone) => zone.place === picked)?.level}. ${note}`
            : `Pick a spot to see its noise level. ${note}`}
        </p>
      </div>
    );
  }
);

export default QuietZoneGuideRow;
