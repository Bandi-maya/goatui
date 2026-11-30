"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Specialty {
  area: string;
  trainer: string;
}

/** Pick a focus area, see which trainer covers it. */
export interface TrainerSpecialtyRowProps extends React.HTMLAttributes<HTMLDivElement> {
  specialties?: Specialty[];
}

const DEFAULT_SPECIALTIES: Specialty[] = [
  { area: "Strength", trainer: "Marcus" },
  { area: "Mobility", trainer: "Aisha" },
  { area: "Postnatal return", trainer: "Elena" },
  { area: "Over-60s", trainer: "Aisha" },
];

export const TrainerSpecialtyRow = React.forwardRef<HTMLDivElement, TrainerSpecialtyRowProps>(
  function TrainerSpecialtyRow({ className, specialties = DEFAULT_SPECIALTIES, ...props }, ref) {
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
        <p className="text-sm font-medium text-foreground">Trainer specialties</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {specialties.map((specialty) => (
            <button
              key={specialty.area}
              type="button"
              aria-pressed={picked === specialty.area}
              onClick={() => setPicked(specialty.area)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === specialty.area ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {specialty.area}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `${specialties.find((specialty) => specialty.area === picked)?.trainer} leads ${picked.toLowerCase()} work here.`
            : "Pick what you want to work on and we will point you at the right person."}
        </p>
      </div>
    );
  }
);

export default TrainerSpecialtyRow;
