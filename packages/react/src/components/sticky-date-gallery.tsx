"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DateGroup {
  /** Sticky header label, e.g. "November 2026". */
  label: string;
  /** Photos in this group. */
  slides: readonly { src: string; alt: string }[];
}

export interface StickyDateGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Month groups with sticky headers inside a scroll frame. */
  groups: readonly DateGroup[];
}

/** Photo journal grouped by month, with sticky headers inside a scroll frame. */
const StickyDateGallery = React.forwardRef<HTMLElement, StickyDateGalleryProps>(
  ({ groups, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Photo journal by month"}
        {...props}
      >
        <div className="h-96 overflow-y-auto rounded-md border border-border bg-muted/30 shadow-sm [scrollbar-width:thin]">
          {groups.map((g) => (
            <div key={g.label}>
              <div className="sticky top-0 z-10 border-b border-border bg-card/95 px-3 py-1.5 backdrop-blur-sm">
                <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{g.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-3">
                {g.slides.map((p) => (
                  <figure
                    key={p.src}
                    className="group m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      draggable={false}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <figcaption className="truncate px-2 py-1 text-[10px] font-medium text-foreground">{p.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
);
StickyDateGallery.displayName = "StickyDateGallery";

export { StickyDateGallery };
