"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { SectionHead } from "../lib/sections";

export interface BentoFeatureGridItem {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  /** Tile footprint inside the mosaic. Default "normal". */
  span?: "normal" | "wide" | "tall";
  /** Optional media slot pinned to the bottom of the tile. */
  media?: React.ReactNode;
}

export interface BentoFeatureGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  items?: BentoFeatureGridItem[];
}

/** Bento mosaic of mixed-size feature tiles; the icon chip inverts on hover. */
const BentoFeatureGrid = React.forwardRef<HTMLElement, BentoFeatureGridProps>(
  ({ className, "aria-label": ariaLabel, eyebrow, title, sub, items = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHead eyebrow={eyebrow} title={title} sub={sub} />
        {items.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "group flex flex-col rounded-xl border border-border bg-card p-4 sm:p-5",
                  item.span === "wide" && "sm:col-span-2",
                  item.span === "tall" && "sm:row-span-2"
                )}
              >
                {item.icon && (
                  <div className="inline-flex size-10 items-center justify-center self-start rounded-lg bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none">
                    {item.icon}
                  </div>
                )}
                <h3 className={cn("text-sm font-semibold text-foreground sm:text-base", item.icon && "mt-3")}>{item.title}</h3>
                {item.description && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>}
                {item.media && <div className="mt-4 overflow-hidden rounded-lg border border-border bg-muted">{item.media}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
);
BentoFeatureGrid.displayName = "BentoFeatureGrid";

export { BentoFeatureGrid };
