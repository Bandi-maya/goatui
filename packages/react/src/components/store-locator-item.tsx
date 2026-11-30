"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { NavIcon, PhoneIcon } from "../lib/geo";

export interface StoreLocatorItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "title"> {
  name: string;
  address: string;
  /** Preformatted, such as "1.2 km". */
  distance?: string;
  /** Hours text, such as "Open until 8 PM". */
  hours?: string;
  open?: boolean;
  phone?: string;
  /** Short tags such as "Pickup" or "Returns". */
  services?: string[];
  selected?: boolean;
  /** Called when the row's name button is pressed. */
  onSelect?: () => void;
  /** URL for the directions link. Opens in a new tab. */
  directionsHref?: string;
}

/** One store in a locator list: name, address, distance, hours, a phone link and a directions link. Put it in a ul. Open state shows as text with a dot, never color alone. */
export function StoreLocatorItem({ name, address, distance, hours, open, phone, services, selected = false, onSelect, directionsHref, className, ...props }: StoreLocatorItemProps) {
  return (
    <li aria-current={selected ? "true" : undefined} className={cn("space-y-2 rounded-xl border bg-card p-4 text-card-foreground", selected ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {onSelect ? <button type="button" onClick={onSelect} className="-mx-1 inline-flex min-h-11 items-center rounded px-1 text-left font-medium focus-visible:outline-2 focus-visible:outline-ring">{name}</button> : <p className="font-medium">{name}</p>}
          <p className="text-sm text-muted-foreground">{address}</p>
        </div>
        {distance && <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{distance}</span>}
      </div>
      {(hours || open !== undefined) && (
        <p className="flex items-center gap-1.5 text-sm"><span aria-hidden className={cn("size-1.5 rounded-full", open === undefined ? "bg-muted-foreground" : open ? "bg-emerald-600" : "bg-destructive")} />{open !== undefined && <span className="font-medium">{open ? "Open" : "Closed"}</span>}{hours && <span className="text-muted-foreground">{open !== undefined ? "· " : ""}{hours}</span>}</p>
      )}
      {services && services.length > 0 && <ul aria-label="Services" className="flex flex-wrap gap-1.5">{services.map((s) => <li key={s} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{s}</li>)}</ul>}
      {(phone || directionsHref) && (
        <div className="flex flex-wrap gap-2 pt-1">
          {phone && <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><PhoneIcon />Call<span className="sr-only"> {name}</span></a>}
          {directionsHref && <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><NavIcon />Directions<span className="sr-only"> to {name}, opens in a new tab</span></a>}
        </div>
      )}
    </li>
  );
}
