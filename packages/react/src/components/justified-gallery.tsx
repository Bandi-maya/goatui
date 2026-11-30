"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface JustifiedItem {
  /** Photo for the slot. */
  slide: CarouselSlide;
  /** flex-grow weight; natural aspect ratios work well (16 for landscape, 10 for portrait). */
  flex: number;
}

export interface JustifiedRow {
  /** Row height classes, e.g. "h-32 sm:h-44". */
  heightClassName?: string;
  items: readonly JustifiedItem[];
}

export interface JustifiedGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Rows of equal height with natural-aspect widths. */
  rows: readonly JustifiedRow[];
}

/** Equal-height rows; widths follow each photo's weight. */
const JustifiedGallery = React.forwardRef<HTMLElement, JustifiedGalleryProps>(
  ({ rows, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none space-y-2.5 sm:space-y-3", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Justified gallery"}
        {...props}
      >
        {rows.map((row, ri) => (
          <div key={ri} className={cn("flex gap-2.5 sm:gap-3", row.heightClassName ?? "h-32 sm:h-44")}>
            {row.items.map(({ slide, flex }, i) => (
              <figure
                key={i}
                style={{ flexGrow: flex, flexBasis: 0 }}
                className="group relative m-0 min-w-0 overflow-hidden rounded-md border border-border bg-card"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-2.5 pt-6 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 bg-black/35">
                  {slide.title ?? slide.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </section>
    );
  }
);
JustifiedGallery.displayName = "JustifiedGallery";

export { JustifiedGallery };
