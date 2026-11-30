"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  clamp,
  noScrollBar,
  useCarouselIndex,
  type CarouselSlide,
} from "./carousel-shared";

export interface ThumbsCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides shown in the viewer and the thumbnail strip. */
  slides: readonly CarouselSlide[];
  /** Controlled active index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active slide changes. */
  onIndexChange?: (index: number) => void;
}

/** Main viewer with a filmstrip of thumbnails underneath. */
const ThumbsCarousel = React.forwardRef<HTMLElement, ThumbsCarouselProps>(
  ({ slides, index, defaultIndex, onIndexChange, className, ...props }, ref) => {
    const n = slides.length;
    const reduce = useReducedMotion();
    const strip = React.useRef<HTMLDivElement>(null);
    const [current, goBase] = useCarouselIndex(n, { index, defaultIndex, onIndexChange });

    const go = React.useCallback(
      (i: number) => {
        const next = clamp(i, 0, n - 1);
        goBase(next);
        const el = strip.current?.children[next] as HTMLElement | undefined;
        el?.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
      },
      [n, goBase]
    );

    const slide = slides[current];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Carousel with thumbnails"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
          <AnimatePresence mode="wait">
            {slide && (
              <motion.img
                key={current}
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                initial={{ opacity: 0, x: reduce ? 0 : 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -28 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="aspect-[16/9] w-full object-cover"
              />
            )}
          </AnimatePresence>
          {slide?.title && (
            <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white">
              {slide.title}
            </span>
          )}
          <div className="absolute inset-y-0 left-2 flex items-center">
            <CircleBtn
              label="Previous slide"
              onClick={() => go(current - 1)}
              className="border-white/20 bg-black/35 text-white hover:bg-black/50"
            >
              <ChevronLeftIcon />
            </CircleBtn>
          </div>
          <div className="absolute inset-y-0 right-2 flex items-center">
            <CircleBtn
              label="Next slide"
              onClick={() => go(current + 1)}
              className="border-white/20 bg-black/35 text-white hover:bg-black/50"
            >
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
        <div ref={strip} className={cn("mt-3 flex gap-2 overflow-x-auto px-0.5 py-0.5", noScrollBar)}>
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show ${s.title ?? s.alt}`}
              aria-current={i === current}
              onClick={() => go(i)}
              className={cn(
                "shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                i === current ? "border-primary ring-2 ring-primary/40" : "border-border opacity-60 hover:opacity-100"
              )}
            >
              <img src={s.src} alt="" draggable={false} loading="lazy" className="h-12 w-20 object-cover sm:h-14 sm:w-24" />
            </button>
          ))}
        </div>
      </section>
    );
  }
);
ThumbsCarousel.displayName = "ThumbsCarousel";

export { ThumbsCarousel };
