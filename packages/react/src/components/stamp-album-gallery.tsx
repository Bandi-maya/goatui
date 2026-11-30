"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StampArt } from "./gallery-art";

export interface Stamp {
  /** Stamp name. */
  name: string;
  /** Country line. */
  country?: string;
  /** Year line. */
  year?: string;
}

export interface StampAlbumGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Stamps; art cycles every 6 entries. */
  stamps: readonly Stamp[];
  /** Header title, e.g. "Album 2, page 14". */
  title?: string;
  /** Header subtitle; defaults to "<n> stamps". */
  subtitle?: string;
}

/** Album rows of stamp cards. */
const StampAlbumGallery = React.forwardRef<HTMLElement, StampAlbumGalleryProps>(
  ({ stamps, title, subtitle, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Stamp album gallery"}
        {...props}
      >
        {title || subtitle !== "" ? (
          <div className="mb-3">
            {title ? <h3 className="text-sm font-bold text-foreground">{title}</h3> : null}
            <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle ?? `${stamps.length} stamps`}</p>
          </div>
        ) : null}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stamps.map((s, i) => (
            <figure
              key={s.name}
              className="group rounded-md border border-border bg-card p-2 shadow-sm transition-shadow hover:shadow-md"
            >
              <span
                className="block overflow-hidden rounded-sm"
                style={{ padding: 6, border: "1px dashed hsl(var(--border))", background: "var(--background)" }}
              >
                <span className="block transition-transform duration-300 group-hover:scale-[1.03]">
                  <StampArt kind={i} />
                </span>
              </span>
              <figcaption className="px-1 pt-1.5">
                <span className="block truncate text-[11px] font-semibold text-foreground">{s.name}</span>
                {s.country || s.year ? (
                  <span className="block text-[10px] text-muted-foreground">
                    {[s.country, s.year].filter(Boolean).join(" · ")}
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
StampAlbumGallery.displayName = "StampAlbumGallery";

export { StampAlbumGallery };
