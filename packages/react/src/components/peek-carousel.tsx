"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  Dots,
  ChevronLeftIcon,
  ChevronRightIcon,
  clamp,
  noScrollBar,
  pad2,
  useCarouselIndex,
  type CarouselSlide,
} from "./carousel-shared";

export interface PeekCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards in the track. */
  slides: readonly CarouselSlide[];
  /** Controlled active index (nearest snap point). */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active card changes. */
  onIndexChange?: (index: number) => void;
}

/** Scroll-snap track where neighbouring cards peek in at the edges. */
const PeekCarousel = React.forwardRef<HTMLElement, PeekCarouselProps>(
  ({ slides, index, defaultIndex, onIndexChange, className, ...props }, ref) => {
    const track = React.useRef<HTMLDivElement>(null);
    const n = slides.length;
    const [current, go] = useCarouselIndex(n, { index, defaultIndex, onIndexChange });

    const onScroll = React.useCallback(() => {
      const el = track.current;
      if (!el || n === 0) return;
      const card = el.querySelector<HTMLElement>("[data-card]");
      if (!card) return;
      const step = card.offsetWidth + 12;
      const nearest = clamp(Math.round(el.scrollLeft / step), 0, n - 1);
      if (nearest !== current) go(nearest);
    }, [n, current, go]);

    const scrollTo = React.useCallback(
      (i: number) => {
        const el = track.current;
        if (!el || n === 0) return;
        const card = el.querySelector<HTMLElement>("[data-card]");
        if (!card) return;
        el.scrollTo({ left: clamp(i, 0, n - 1) * (card.offsetWidth + 12), behavior: "smooth" });
        go(i);
      },
      [n, go]
    );

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Peek carousel"}
        {...props}
      >
        <div className="relative">
          <div
            ref={track}
            onScroll={onScroll}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") scrollTo(current - 1);
              if (e.key === "ArrowRight") scrollTo(current + 1);
            }}
            className={cn(
              "flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
              noScrollBar
            )}
          >
            {slides.map((s, i) => (
              <figure
                key={i}
                data-card
                aria-hidden={i !== current}
                className="w-[78%] shrink-0 snap-center overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-[46%] lg:w-[31.5%]"
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  draggable={false}
                  className="aspect-[3/2] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="flex items-center justify-between gap-2 p-3 sm:p-3.5">
                  <div className="min-w-0">
                    {s.title && <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>}
                    {s.tag && <p className="text-xs text-muted-foreground">{s.tag}</p>}
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                    {pad2(i + 1)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-background" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-background" />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 px-1">
          <Dots count={n} index={current} onPick={scrollTo} />
          <div className="flex gap-2">
            <CircleBtn label="Previous slide" onClick={() => scrollTo(current - 1)}>
              <ChevronLeftIcon />
            </CircleBtn>
            <CircleBtn label="Next slide" onClick={() => scrollTo(current + 1)}>
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
      </section>
    );
  }
);
PeekCarousel.displayName = "PeekCarousel";

export { PeekCarousel };
