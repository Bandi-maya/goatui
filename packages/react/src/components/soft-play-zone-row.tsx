"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SoftPlayZone {
  zone: string;
  ages: string;
  note: string;
}

/** Soft play zones by age band. */
export interface SoftPlayZoneRowProps extends React.HTMLAttributes<HTMLDivElement> {
  zones?: SoftPlayZone[];
  houseRule?: string;
}

const DEFAULT_ZONES: SoftPlayZone[] = [
  { zone: "Toddler frame", ages: "0 - 3", note: "Padded, low slides, ball pond" },
  { zone: "Big frame", ages: "4 - 11", note: "Three storeys, twin slide, rope bridge" },
];

export const SoftPlayZoneRow = React.forwardRef<HTMLDivElement, SoftPlayZoneRowProps>(
  function SoftPlayZoneRow(
    { className, zones = DEFAULT_ZONES, houseRule = "Socks on for everyone, grown-ups included.", ...props },
    ref
  ) {
    const [picked, setPicked] = React.useState<string | null>(null);
    const current = zones.find((zone) => zone.zone === picked) ?? null;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Soft play</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {zones.map((zone) => (
            <button
              key={zone.zone}
              type="button"
              aria-pressed={picked === zone.zone}
              onClick={() => setPicked(zone.zone)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === zone.zone ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {zone.zone}, {zone.ages}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? `${current.zone}: ${current.note}. ${houseRule}` : `Pick a zone to see what is in it. ${houseRule}`}
        </p>
      </div>
    );
  }
);

export default SoftPlayZoneRow;
