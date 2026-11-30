"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface BentoCell {
  /** Photo for the cell. */
  slide: CarouselSlide;
  /** Extra grid span classes, e.g. "col-span-2 row-span-2". */
  className?: string;
}

export interface BentoGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Cells with optional span classes; falls back to a default arrangement when given plain slides. */
  cells: readonly BentoCell[];
}

/** Mixed-size photo bento; captions fade in on hover. */
const BentoGallery = React.forwardRef<HTMLElement, BentoGalleryProps>(
  ({ cells, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Bento gallery"}
        {...props}
      >
        <div className="grid auto-rows-[96px] grid-cols-2 gap-2.5 sm:auto-rows-[120px] sm:grid-cols-4 sm:gap-3">
          {cells.map(({ slide, className: cls }, i) => (
            <figure
              key={i}
              className={cn("group relative overflow-hidden rounded-md border border-border bg-card", cls)}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-2.5 pt-7 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-black/35">
                {slide.title ?? slide.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }
);
BentoGallery.displayName = "BentoGallery";

export { BentoGallery };
