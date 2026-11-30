"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface AccessNote { id: string; label: string; detail: string; available: boolean }
export interface VenueInfoCardProps {
  name: string;
  address: string;
  mapHref?: string;
  /** Step-free entrance, hearing loop, quiet room and so on. */
  access: readonly AccessNote[];
  transit?: string;
  className?: string;
}

/** Where the event is and how to get in. Each access note is written as "Available" or "Not available", never by icon or color only. */
function VenueInfoCard({ name, address, mapHref, access, transit, className }: VenueInfoCardProps) {
  return (
    <section aria-label={`Venue: ${name}`} className={cn(card, "w-full max-w-md space-y-3", className)}>
      <header><h3 className="text-sm font-semibold text-foreground">{name}</h3><address className="text-sm not-italic text-muted-foreground">{address}</address>{mapHref && <a href={mapHref} className="inline-flex min-h-11 items-center text-sm text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open in maps</a>}</header>
      {transit && <p className="text-sm text-foreground"><span className="text-muted-foreground">Getting there: </span>{transit}</p>}
      <div><h4 className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Access</h4>
        <ul className="space-y-1">{access.map((a) => <li key={a.id} className="text-sm"><span className="font-medium text-foreground">{a.label}</span>: <span className={a.available ? "text-success" : "text-destructive"}>{a.available ? "Available" : "Not available"}</span><span className="block text-xs text-muted-foreground">{a.detail}</span></li>)}</ul></div>
    </section>
  );
}

export { VenueInfoCard };
