"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ZoomIcon, type CarouselSlide } from "./carousel-shared";

export interface MasonryGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; natural aspect ratios drive the masonry rhythm. */
  slides: readonly CarouselSlide[];
}

/** Column masonry with captions on hover. */
const MasonryGallery = React.forwardRef<HTMLElement, MasonryGalleryProps>(
  ({ slides, className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Masonry gallery"}
        {...props}
      >
        <div className="columns-2 gap-3 sm:columns-3">
          {slides.map((p, i) => (
            <figure
              key={i}
              className="group relative mb-3 break-inside-avoid overflow-hidden rounded-md border border-border bg-card"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 p-3 pt-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 bg-black/37">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">{p.title ?? p.alt}</p>
                  {p.tag ? <p className="text-[10px] text-white/70">{p.tag}</p> : null}
                </div>
                <ZoomIcon size={14} className="shrink-0 text-white/80" />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }
);
MasonryGallery.displayName = "MasonryGallery";

export { MasonryGallery };
