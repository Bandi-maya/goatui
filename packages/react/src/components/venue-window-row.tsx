"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VenueWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  venue: string;
  /** Day text. */
  day: string;
  /** Time the booking starts. */
  starts: string;
  /** Minutes for setup. */
  setup: number;
  /** Minutes of party. */
  party: number;
  /** Minutes for clean up. */
  cleanup: number;
}

/** A venue rental window row. The venue and day, a bar of the rented window split into setup (hollow), party (solid) and clean up (dashed), the minutes in words under each part, and the total hire time. */
const VenueWindowRow = React.forwardRef<HTMLDivElement, VenueWindowRowProps>(({ venue, day, starts, setup, party, cleanup, className, ...props }, ref) => {
  const total = setup + party + cleanup;
  const h = Math.floor(total / 60), m = total % 60;
  const w = (n: number) => ({ flexGrow: n, flexBasis: 0 });
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="break-words text-sm font-semibold text-foreground">{venue}</p>
        <p className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{day}, from {starts}</p>
      </div>
      <div role="img" aria-label={`Setup ${setup} minutes, party ${party} minutes, clean up ${cleanup} minutes`} className="mt-2 flex h-6 overflow-hidden rounded-sm border-2 border-foreground">
        <span style={w(setup)} className="bg-card" />
        <span style={w(party)} className="border-x-2 border-foreground bg-foreground" />
        <span style={w(cleanup)} className="border-dashed bg-muted" />
      </div>
      <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs tabular-nums text-foreground">
        <li className="flex items-center gap-1"><span aria-hidden className="h-2.5 w-2.5 rounded-sm border-2 border-foreground bg-card" />Setup {setup} min</li>
        <li className="flex items-center gap-1 font-semibold"><span aria-hidden className="h-2.5 w-2.5 rounded-sm bg-foreground" />Party {party} min</li>
        <li className="flex items-center gap-1"><span aria-hidden className="h-2.5 w-2.5 rounded-sm border border-foreground bg-muted" />Clean up {cleanup} min</li>
      </ul>
      <p className="mt-2 border-t border-border pt-2 text-xs font-semibold text-foreground">Hired for {h > 0 ? `${h} h` : ""}{h > 0 && m > 0 ? " " : ""}{m > 0 ? `${m} min` : ""}</p>
    </div>
  );
});
VenueWindowRow.displayName = "VenueWindowRow";

export { VenueWindowRow };
