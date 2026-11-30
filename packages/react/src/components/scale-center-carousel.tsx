"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, noScrollBar, type CarouselSlide } from "./carousel-shared";

export interface ScaleCenterCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards in the free-scroll track; the centred one grows. */
  slides: readonly CarouselSlide[];
  /** Helper line under the track. Pass an empty string to hide. */
  hint?: string;
}

/** Free-scroll track where the centred card scales up and brightens. */
const ScaleCenterCarousel = React.forwardRef<HTMLElement, ScaleCenterCarouselProps>(
  ({ slides, hint = "Scroll or drag - the centred card comes forward", className, ...props }, ref) => {
    const track = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
      const el = track.current;
      if (!el) return;
      let raf = 0;
      const update = () => {
        raf = 0;
        const mid = el.scrollLeft + el.clientWidth / 2;
        el.querySelectorAll<HTMLElement>("[data-grow]").forEach((card) => {
          const c = card.offsetLeft + card.offsetWidth / 2;
          const d = clamp(1 - Math.abs(mid - c) / (el.clientWidth * 0.62), 0, 1);
          card.style.transform = `scale(${0.9 + d * 0.1})`;
          card.style.opacity = String(0.55 + d * 0.45);
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      el.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      return () => {
        el.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (raf) cancelAnimationFrame(raf);
      };
    }, []);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Scaling center carousel"}
        {...props}
      >
        <div
          ref={track}
          tabIndex={0}
          className={cn(
            "flex snap-x snap-proximity gap-3 overflow-x-auto px-[18%] py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:px-[26%]",
            noScrollBar
          )}
        >
          {slides.map((s, i) => (
            <figure
              key={i}
              data-grow
              className="w-40 shrink-0 snap-center overflow-hidden rounded-md border border-border bg-card shadow-sm transition-opacity duration-150 will-change-transform sm:w-48"
            >
              <img src={s.src} alt={s.alt} draggable={false} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="p-3">
                {s.title && <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>}
                {s.tag && <p className="text-xs text-muted-foreground">{s.tag}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
        {hint && <p className="mt-1 text-center text-xs text-muted-foreground">{hint}</p>}
      </section>
    );
  }
);
ScaleCenterCarousel.displayName = "ScaleCenterCarousel";

export { ScaleCenterCarousel };
