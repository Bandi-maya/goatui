"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface VenueInfoCardPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  address?: string;
  capacity?: string;
  amenities?: string[];
  /** Preformatted, e.g. "Doors 18:00". */
  doorsOpen?: string;
  directionsHref?: string;
  ageRestriction?: string;
}

/** Venue info card for event pages: address, capacity, amenities and a directions link. */
export const VenueInfoCardWorker = React.forwardRef<HTMLDivElement, VenueInfoCardPropsWorker>(function VenueInfoCardWorker(
  { className, name, address, capacity, amenities = [], doorsOpen, directionsHref, ageRestriction, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground break-words">{name}</h3>
      {address && <p className="mt-0.5 text-sm text-muted-foreground">{address}</p>}
      <dl className="mt-3 space-y-1.5 text-sm">
        {capacity && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Capacity</dt><dd className="tabular-nums font-medium text-foreground">{capacity}</dd></div>}
        {doorsOpen && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Doors</dt><dd className="tabular-nums font-medium text-foreground">{doorsOpen}</dd></div>}
        {ageRestriction && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Age</dt><dd className="font-medium text-foreground">{ageRestriction}</dd></div>}
      </dl>
      {amenities.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {amenities.map((a) => <span key={a} className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-foreground">{a}</span>)}
        </div>
      )}
      {directionsHref && (
        <a href={directionsHref} className={cn("mt-4 inline-flex min-h-9 items-center rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          Get directions
        </a>
      )}
    </div>
  );
});
