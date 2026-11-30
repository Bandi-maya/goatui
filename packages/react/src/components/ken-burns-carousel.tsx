"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  Dots,
  mod,
  pad2,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

const KB_MOVES = [
  { scale: [1, 1.16], x: [0, -18], y: [0, -12] },
  { scale: [1.16, 1], x: [-14, 0], y: [-8, 0] },
  { scale: [1, 1.18], x: [0, 16], y: [0, 10] },
];

export interface KenBurnsCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos to drift through. */
  slides: readonly CarouselSlide[];
  /** Milliseconds between slides. */
  interval?: number;
  /** Called when the slide changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the controls; empty string hides it. */
  hint?: string;
}

/** Autoplay crossfade with a slow pan/zoom per slide; hover or focus holds it. */
const KenBurnsCarousel = React.forwardRef<HTMLElement, KenBurnsCarouselProps>(
  ({ slides, interval = 4200, onIndexChange, hint = "Each photo drifts and breathes while it is on stage. Hover to hold.", className, ...props }, ref) => {
    const t = useT({ duration: 0.7, ease: "easeInOut" });
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(0);
    const [paused, setPaused] = React.useState(false);
    const n = slides.length;

    const go = (next: number) => {
      setIndex((i) => {
        const v = mod(next, Math.max(n, 1));
        if (v !== i) onIndexChange?.(v);
        return v;
      });
    };

    React.useEffect(() => {
      if (paused || reduce || n === 0) return;
      const id = setInterval(() => {
        setIndex((i) => {
          const v = mod(i + 1, n);
          if (v !== i) onIndexChange?.(v);
          return v;
        });
      }, interval);
      return () => clearInterval(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [paused, reduce, n, interval]);

    const s = n > 0 ? slides[mod(index, n)] : undefined;
    const kb = KB_MOVES[mod(index, KB_MOVES.length)];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Ken Burns carousel"}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        {...props}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card shadow-sm">
          {s ? (
            <AnimatePresence mode="sync">
              <motion.figure
                key={mod(index, n)}
                className="absolute inset-0 m-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={t}
              >
                <motion.img
                  src={s.src}
                  alt={s.alt}
                  draggable={false}
                  className="h-full w-full object-cover"
                  initial={false}
                  animate={reduce ? undefined : { scale: kb.scale, x: kb.x, y: kb.y }}
                  transition={reduce ? { duration: 0 } : { duration: 4.6, ease: "linear" }}
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between px-3 pb-2.5 pt-10 bg-black/32">
                  <span className="text-sm font-bold text-white">{s.title ?? s.alt}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                    {pad2(mod(index, n) + 1)} / {pad2(n)}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          ) : null}
          <div className="absolute left-2 top-1/2 -translate-y-1/2">
            <CircleBtn onClick={() => go(index - 1)} label="Previous slide" disabled={n === 0}>
              <ChevronLeftIcon />
            </CircleBtn>
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <CircleBtn onClick={() => go(index + 1)} label="Next slide" disabled={n === 0}>
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
        <div className="mt-3">
          <Dots count={n} index={mod(index, Math.max(n, 1))} onPick={(i) => go(i)} />
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
KenBurnsCarousel.displayName = "KenBurnsCarousel";

export { KenBurnsCarousel };
