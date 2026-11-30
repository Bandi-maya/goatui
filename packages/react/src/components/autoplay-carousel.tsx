"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlayIcon,
  PauseIcon,
  mod,
  pad2,
  type CarouselSlide,
} from "./carousel-shared";

export interface AutoplayCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides to rotate through. */
  slides: readonly CarouselSlide[];
  /** Milliseconds between slides. */
  interval?: number;
  /** Called when the visible slide changes. */
  onIndexChange?: (index: number) => void;
}

/** Self-playing carousel with progress bar, pause on hover, and a play/pause control. Respects reduced motion (starts paused). */
const AutoplayCarousel = React.forwardRef<HTMLElement, AutoplayCarouselProps>(
  ({ slides, interval = 4000, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(0);
    const [playing, setPlaying] = React.useState(!reduce);
    const [hovering, setHovering] = React.useState(false);
    const run = playing && !hovering && slides.length > 0;

    const go = (next: number) => {
      setIndex((i) => {
        const v = mod(next, slides.length);
        if (v !== i) onIndexChange?.(v);
        return v;
      });
    };

    React.useEffect(() => {
      if (!run) return;
      const id = setInterval(() => {
        setIndex((i) => {
          const v = mod(i + 1, slides.length);
          if (v !== i) onIndexChange?.(v);
          return v;
        });
      }, interval);
      return () => clearInterval(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [run, interval, slides.length]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Autoplay carousel"}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        {...props}
      >
        <div className="relative h-52 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:h-64">
          {slides.map((s, i) => (
            <motion.figure
              key={i}
              className="absolute inset-0 m-0"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.04 }}
              transition={reduce ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
              aria-hidden={i !== index}
            >
              <img src={s.src} alt={s.alt} className="h-full w-full object-cover" draggable={false} />
              {s.title || s.tag ? (
                <figcaption className="absolute bottom-0 left-0 w-full p-3 pt-10 bg-black/30">
                  {s.title ? <p className="text-sm font-bold text-white">{s.title}</p> : null}
                  {s.tag ? <p className="text-[11px] text-white/75">{s.tag}</p> : null}
                </figcaption>
              ) : null}
            </motion.figure>
          ))}
          {slides.length > 0 ? (
            <span className="absolute right-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur-sm">
              {pad2(index + 1)} / {pad2(slides.length)}
            </span>
          ) : null}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <CircleBtn onClick={() => setPlaying((p) => !p)} label={playing ? "Pause autoplay" : "Start autoplay"}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </CircleBtn>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <motion.div
              key={`${index}-${run}`}
              className="h-full rounded-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: run ? "100%" : "0%" }}
              transition={run && !reduce ? { duration: interval / 1000, ease: "linear" } : { duration: 0.2 }}
            />
          </div>
          <CircleBtn onClick={() => go(index - 1)} label="Previous slide" disabled={slides.length === 0}>
            <ChevronLeftIcon />
          </CircleBtn>
          <CircleBtn onClick={() => go(index + 1)} label="Next slide" disabled={slides.length === 0}>
            <ChevronRightIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
AutoplayCarousel.displayName = "AutoplayCarousel";

export { AutoplayCarousel };
