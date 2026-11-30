"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExhibitItem {
  src: string;
  title: string;
  /** Medium line on the placard, e.g. "Archival pigment print". */
  medium?: string;
  /** Year or date line on the placard. */
  year?: string;
}

export interface ExhibitWallGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Exhibits to hang. */
  exhibits: readonly ExhibitItem[];
}

/** Museum wall: matted frames with placards. */
const ExhibitWallGallery = React.forwardRef<HTMLElement, ExhibitWallGalleryProps>(
  ({ exhibits, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Exhibition wall"}
        {...props}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {exhibits.map((e) => (
            <figure key={e.src} className="group m-0">
              <div className="rounded-[4px] border border-border bg-card p-2.5 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
                <div className="overflow-hidden rounded-[2px] border border-border/60">
                  <img
                    src={e.src}
                    alt={e.title}
                    draggable={false}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
              <figcaption className="mx-auto mt-2 max-w-[85%] rounded-[3px] border border-border bg-card px-3 py-1.5 text-center shadow-sm">
                <span className="block truncate text-[11px] font-semibold italic text-foreground">{e.title}</span>
                {e.medium || e.year ? (
                  <span className="block text-[9px] text-muted-foreground">
                    {[e.medium, e.year].filter(Boolean).join(", ")}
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
ExhibitWallGallery.displayName = "ExhibitWallGallery";

export { ExhibitWallGallery };
