"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface AdoptablePetCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
  species?: string;
  age?: string;
  shelter?: string;
  distanceKm?: number;
  traits?: string[];
  onApply?: () => void;
}

/** Adoptable pet card: shelter listing with traits and an apply action. */
export const AdoptablePetCard = React.forwardRef<HTMLDivElement, AdoptablePetCardProps>(function AdoptablePetCard(
  { className, name = "Milo", species = "Cat", age = "8 months", shelter = "CUPA Shelter", distanceKm = 4.2, traits = ["Playful", "Litter trained", "Good with dogs"], onApply, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-warning/15 text-lg font-bold text-warning">{name.slice(0, 1)}</span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-base font-semibold text-foreground">{name}</p>
          <p className="break-words text-xs text-muted-foreground">{species} · {age} · {shelter} · {distanceKm} km away</p>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1">
        {traits.map((t) => (
          <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-foreground">{t}</span>
        ))}
      </div>
      {onApply && (
        <button type="button" onClick={onApply} className={cn("mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          Apply to adopt {name}
        </button>
      )}
    </div>
  );
});
