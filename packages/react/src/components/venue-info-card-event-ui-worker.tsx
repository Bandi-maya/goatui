"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronRight } from "../lib/sections";

export interface VenueFactEventUiWorker {
  label: string;
  value: string;
}

export interface VenueInfoCardPropsEventUiWorker extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  address?: string;
  /** Map or photo slot. */
  media?: React.ReactNode;
  facts?: VenueFactEventUiWorker[];
  directionsLabel?: string;
  directionsHref?: string;
}

/** Venue card: map slot, address, small facts grid and a directions link. */
const VenueInfoCardEventUiWorker = React.forwardRef<HTMLElement, VenueInfoCardPropsEventUiWorker>(
  ({ className, "aria-label": ariaLabel, name, address, media, facts = [], directionsLabel = "Get directions", directionsHref = "#", ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-border bg-card sm:grid sm:grid-cols-2">
          <div className="min-h-40 bg-muted">
            {media ?? <div className="size-full min-h-40" aria-hidden />}
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{name}</h2>
            {address && <p className="mt-1 text-sm text-muted-foreground">{address}</p>}
            {facts.length > 0 && (
              <dl className="mt-4 grid grid-cols-2 gap-3">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{f.label}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-foreground">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <a
              href={directionsHref}
              className="group mt-4 inline-flex min-h-11 items-center gap-1 rounded-xl border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {directionsLabel}
              <IconChevronRight size={16} className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
);
VenueInfoCardEventUiWorker.displayName = "VenueInfoCardEventUiWorker";

export { VenueInfoCardEventUiWorker };
