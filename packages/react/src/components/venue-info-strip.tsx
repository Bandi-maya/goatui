"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/event-utils";

export interface VenueInfoStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  address: string;
  /** Link to the venue on a map. */
  mapHref?: string;
  note?: string;
}

/** Venue name and address with a map link that opens in a new tab and says so. */
const VenueInfoStrip = React.forwardRef<HTMLDivElement, VenueInfoStripProps>(({ name, address, mapHref, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <div className="min-w-0 flex-1 text-sm">
      <p className="font-semibold">{name}</p>
      <p className="text-muted-foreground">{address}</p>
      {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
    </div>
    {mapHref ? <a href={mapHref} target="_blank" rel="noopener noreferrer" className={cn("inline-flex min-h-11 items-center rounded-full bg-secondary px-4 text-sm font-semibold text-secondary-foreground", focusRing)}>Open in maps<span className="sr-only"> (opens in a new tab)</span></a> : null}
  </div>
));
VenueInfoStrip.displayName = "VenueInfoStrip";

export { VenueInfoStrip };
