"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { LabelArt } from "./gallery-art";

export interface MatchboxLabel {
  /** Brand name, drawn onto the label. */
  brand: string;
  /** Year line. */
  year?: string;
  /** Origin line. */
  where?: string;
}

export interface MatchboxLabelsGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Labels; art cycles every 6 entries. */
  labels: readonly MatchboxLabel[];
  /** Header title, e.g. "Matchbox labels". */
  title?: string;
  /** Header subtitle; defaults to "<n> labels". */
  subtitle?: string;
}

/** Retro matchbox label collection. */
const MatchboxLabelsGallery = React.forwardRef<HTMLElement, MatchboxLabelsGalleryProps>(
  ({ labels, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Matchbox label gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle ?? `${labels.length} labels`}</p>
          </div>
        ) : null}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {labels.map((m, i) => (
            <figure
              key={m.brand}
              className="group rounded-md border border-border bg-card p-2 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="block overflow-hidden rounded-sm border border-border bg-background">
                <span className="block transition-transform duration-300 group-hover:scale-[1.03]">
                  <LabelArt kind={i} brand={m.brand} />
                </span>
              </span>
              <figcaption className="px-1 pt-1.5">
                <span className="block truncate text-[11px] font-semibold text-foreground">{m.brand}</span>
                {m.where || m.year ? (
                  <span className="block text-[10px] text-muted-foreground">
                    {[m.where, m.year].filter(Boolean).join(" · ")}
                  </span>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }
);
MatchboxLabelsGallery.displayName = "MatchboxLabelsGallery";

export { MatchboxLabelsGallery };
