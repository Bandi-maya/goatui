"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface HoverZoomGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Tiles in the grid. */
  slides: readonly CarouselSlide[];
  /** Called when a tile is activated. */
  onSelectItem?: (index: number) => void;
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Tiles zoom on hover or focus; captions slide up. */
const HoverZoomGallery = React.forwardRef<HTMLElement, HoverZoomGalleryProps>(
  ({ slides, onSelectItem, hint = "Hover or focus a tile - the caption slides up.", className, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Hover zoom gallery"}
        {...props}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {slides.map((p, i) => (
            <figure key={i} className="group relative m-0 aspect-square overflow-hidden rounded-md border border-border bg-muted">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-focus-within:scale-110 group-hover:scale-110"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-3 py-2 backdrop-blur-sm transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0">
                <p className="text-xs font-bold text-foreground">{p.title ?? p.alt}</p>
                {p.tag ? <p className="text-[11px] text-muted-foreground">{p.tag}</p> : null}
              </figcaption>
              <button
                type="button"
                aria-label={`View ${p.title ?? p.alt}`}
                onClick={() => onSelectItem?.(i)}
                className="absolute inset-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
            </figure>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
HoverZoomGallery.displayName = "HoverZoomGallery";

export { HoverZoomGallery };
