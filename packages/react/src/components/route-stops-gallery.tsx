"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RouteStop {
  src: string;
  /** Stop name, used as alt text too. */
  name: string;
  /** One-line note under the name. */
  note?: string;
  /** Distance chip, e.g. "128 km". */
  km?: string;
}

export interface RouteStopsGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Stops along the route. */
  stops: readonly RouteStop[];
  /** Header title, e.g. "Four days down the coast". */
  title?: string;
  /** Header subtitle; defaults to "<n> stops". */
  subtitle?: string;
}

/** Trip stops along a connector line. */
const RouteStopsGallery = React.forwardRef<HTMLElement, RouteStopsGalleryProps>(
  ({ stops, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Route stops gallery"}
        {...props}
      >
      {title || subtitle !== "" ? (
        <div className="mb-3">
          {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
          <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle ?? `${stops.length} stops`}</p>
        </div>
      ) : null}
      <ol className="flex flex-col">
        {stops.map((s, i) => (
          <li key={s.name} className="flex gap-3">
            <span className="flex w-8 shrink-0 flex-col items-center">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-bold",
                  i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"
                )}
              >
                {i + 1}
              </span>
              {i < stops.length - 1 ? (
                <span className="w-px flex-1 border-l border-dashed border-border" style={{ minHeight: 12 }} />
              ) : null}
            </span>
            <figure
              className={cn(
                "mb-3 min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-card shadow-sm",
                i % 2 === 1 && "sm:ml-8"
              )}
            >
              <img src={s.src} alt={s.name} loading="lazy" className="block aspect-[21/9] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-foreground">{s.name}</span>
                  {s.note ? <span className="block truncate text-[10px] text-muted-foreground">{s.note}</span> : null}
                </span>
                {s.km ? (
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold tabular-nums text-muted-foreground">
                    {s.km}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
      </section>
    );
  }
);
RouteStopsGallery.displayName = "RouteStopsGallery";

export { RouteStopsGallery };
