"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { PlayIcon, PauseIcon, mod, useCarouselIndex, type CarouselSlide } from "./carousel-shared";

export interface FadeCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides crossfaded on a timer. */
  slides: readonly CarouselSlide[];
  /** Autoplay seconds per slide. */
  interval?: number;
  /** Controlled active index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active slide changes. */
  onIndexChange?: (index: number) => void;
  /** Start with autoplay paused. */
  defaultPaused?: boolean;
}

/** Autoplay crossfade carousel with per-slide progress bars. Pauses on hover. */
const FadeCarousel = React.forwardRef<HTMLElement, FadeCarouselProps>(
  (
    { slides, interval = 4.2, index, defaultIndex, onIndexChange, defaultPaused = false, className, ...props },
    ref
  ) => {
    const n = slides.length;
    const [current, go] = useCarouselIndex(n, { index, defaultIndex, onIndexChange, wrap: true });
    const [playing, setPlaying] = React.useState(!defaultPaused);
    const [hover, setHover] = React.useState(false);
    const reduce = useReducedMotion();

    React.useEffect(() => {
      if (!playing || hover || reduce || n < 2) return;
      const id = setInterval(() => go(current + 1), interval * 1000);
      return () => clearInterval(id);
    }, [playing, hover, reduce, n, current, go, interval]);

    const slide = slides[current];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Autoplay fade carousel"}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        {...props}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card shadow-sm sm:aspect-[16/8]">
          <AnimatePresence mode="sync">
            {slide && (
              <motion.img
                key={current}
                src={slide.src}
                alt={slide.alt}
                draggable={false}
                initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.9, ease: [0.32, 0.72, 0, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pt-12 bg-black/35">
            <div className="min-w-0">
              {slide?.title && <p className="truncate text-sm font-semibold text-white">{slide.title}</p>}
              {slide?.tag && <p className="text-xs text-white/70">{slide.tag}</p>}
            </div>
            <button
              type="button"
              aria-label={playing ? "Pause autoplay" : "Start autoplay"}
              onClick={() => setPlaying((p) => !p)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white transition-colors hover:bg-black/50 active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {playing ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
            </button>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
              onClick={() => go(i)}
              className="relative h-1.5 w-8 overflow-hidden rounded-full bg-muted-foreground/25 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {i === current && (
                <motion.span
                  key={`p-${current}-${playing}-${hover}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: playing && !hover && !reduce ? "100%" : "0%" }}
                  transition={{ duration: playing && !hover && !reduce ? interval : 0.25, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </section>
    );
  }
);
FadeCarousel.displayName = "FadeCarousel";

export { FadeCarousel };
