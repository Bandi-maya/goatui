"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlantArt } from "./gallery-art";

export interface Plant {
  /** Plant name. */
  name: string;
  /** Latin name (not displayed by default; kept for callers). */
  latin?: string;
  /** Light need, e.g. "Indirect". */
  light?: string;
  /** Watering interval in days. */
  every?: number;
}

export interface PlantShelfGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Plants on the shelf; art cycles every 4 entries. */
  plants: readonly Plant[];
  /** Header title, e.g. "The shelf by the window". */
  title?: string;
  /** Header subtitle; defaults to "Tap water when you have watered one". */
  subtitle?: string;
  /** Controlled watered indexes. */
  watered?: readonly number[];
  /** Uncontrolled initial watered indexes. */
  defaultWatered?: readonly number[];
  /** Called when the watered set changes. */
  onWateredChange?: (watered: number[]) => void;
}

/** Houseplants with watering state. */
const PlantShelfGallery = React.forwardRef<HTMLElement, PlantShelfGalleryProps>(
  ({ plants, title, subtitle, watered, defaultWatered = [], onWateredChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<ReadonlySet<number>>(() => new Set(defaultWatered));
    const wateredSet = watered !== undefined ? new Set(watered) : inner;

    const water = (i: number) => {
      const next = new Set(wateredSet);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      if (watered === undefined) setInner(next);
      onWateredChange?.(Array.from(next).sort((a, b) => a - b));
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Plant shelf gallery"}
        {...props}
      >
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {subtitle ?? "Tap water when you have watered one"}
            </p>
          </div>
          <span
            className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground"
            aria-live="polite"
          >
            {wateredSet.size} of {plants.length} watered
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {plants.map((p, i) => {
            const done = wateredSet.has(i);
            return (
              <figure
                key={p.name}
                className={cn(
                  "overflow-hidden rounded-md border bg-card shadow-sm transition-colors",
                  done ? "border-primary/50" : "border-border"
                )}
              >
                <PlantArt kind={i} />
                <figcaption className="flex items-center gap-2 px-3 py-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-foreground">{p.name}</span>
                    {p.light || p.every !== undefined ? (
                      <span className="block truncate text-[10px] text-muted-foreground">
                        {p.light ? `${p.light} light` : ""}
                        {p.light && p.every !== undefined ? " · " : ""}
                        {p.every !== undefined ? `every ${p.every} days` : ""}
                      </span>
                    ) : null}
                  </span>
                  <button
                    type="button"
                    onClick={() => water(i)}
                    aria-label={done ? `Mark ${p.name} not watered` : `Water ${p.name}`}
                    aria-pressed={done}
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                      done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
                    )}
                  >
                    {done ? "Watered" : "Water"}
                  </button>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    );
  }
);
PlantShelfGallery.displayName = "PlantShelfGallery";

export { PlantShelfGallery };
