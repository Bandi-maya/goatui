"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SnapDotsSlide {
  src: string;
  alt: string;
  title?: string;
}

export interface SnapDotsGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Slides in the snap strip. */
  slides: SnapDotsSlide[];
  /** Accessible label for the strip. */
  ariaLabel?: string;
}

/** A horizontal scroll-snap strip with dots that track and steer the active slide. */
const SnapDotsGallery = React.forwardRef<HTMLDivElement, SnapDotsGalleryProps>(
  ({ slides, ariaLabel = "Gallery", className, ...props }, ref) => {
    const track = React.useRef<HTMLDivElement | null>(null);
    const [active, setActive] = React.useState(0);

    const onScroll = () => {
      const el = track.current;
      if (!el) return;
      const slide = el.firstElementChild as HTMLElement | null;
      const w = slide?.clientWidth || el.clientWidth || 1;
      setActive(Math.min(slides.length - 1, Math.round(el.scrollLeft / w)));
    };

    const goTo = (i: number) => {
      const el = track.current;
      if (!el) return;
      const slide = el.firstElementChild as HTMLElement | null;
      const w = slide?.clientWidth || el.clientWidth;
      setActive(i);
      try {
        el.scrollTo({ left: w * i, behavior: "smooth" });
      } catch {
        el.scrollLeft = w * i;
      }
    };

    return (
      <div ref={ref} className={cn("relative", className)} {...props}>
        <div
          ref={track}
          role="region"
          aria-label={ariaLabel}
          aria-roledescription="carousel"
          onScroll={onScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => (
            <figure
              key={slide.src + i}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              className="relative w-full shrink-0 snap-center overflow-hidden rounded-xl border border-border"
            >
              <img src={slide.src} alt={slide.alt} className="aspect-[16/10] w-full object-cover" />
              {slide.title ? (
                <figcaption className="absolute bottom-0 left-0 right-0 px-4 pb-3 pt-8 text-sm font-medium text-white bg-black/30">
                  {slide.title}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
        <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label="Slides">
          {slides.map((slide, i) => (
            <button
              key={slide.src + i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active === i ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70"
              )}
            />
          ))}
        </div>
      </div>
    );
  }
);
SnapDotsGallery.displayName = "SnapDotsGallery";

export { SnapDotsGallery };
