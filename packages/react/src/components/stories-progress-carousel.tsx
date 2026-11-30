"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, animate } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  mod,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface StoriesProgressCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Story slides; segmented bars auto-advance through them. */
  slides: readonly CarouselSlide[];
  /** Seconds per story. */
  slideSeconds?: number;
  /** Brand row shown under the bars; omit to hide. */
  brand?: { initials: string; name: string; meta?: string };
  /** Called when the story changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the carousel; empty string hides it. */
  hint?: string;
}

/** Segmented bars auto-advance; press and hold to pause. */
const StoriesProgressCarousel = React.forwardRef<HTMLElement, StoriesProgressCarouselProps>(
  ({ slides, slideSeconds = 4.2, brand, onIndexChange, hint = "Segments fill and advance on their own. Press and hold to pause.", className, ...props }, ref) => {
    const t = useT({ duration: 0.45, ease: "easeOut" });
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(0);
    const [held, setHeld] = React.useState(false);
    const progress = useMotionValue(0);
    const lastIndex = React.useRef(index);
    const n = slides.length;

    React.useEffect(() => {
      if (reduce || held || n === 0) return;
      if (lastIndex.current !== index) {
        progress.set(0);
        lastIndex.current = index;
      }
      const controls = animate(progress, 1, {
        duration: slideSeconds * (1 - progress.get()),
        ease: "linear",
        onComplete: () =>
          setIndex((i) => {
            const v = mod(i + 1, n);
            if (v !== i) onIndexChange?.(v);
            return v;
          }),
      });
      return () => controls.stop();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, held, reduce, progress, n, slideSeconds]);

    const go = (d: number) => {
      if (n === 0) return;
      setIndex((i) => {
        const v = mod(i + d, n);
        if (v !== i) onIndexChange?.(v);
        return v;
      });
    };
    const s = n > 0 ? slides[mod(index, n)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-md select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Stories carousel"}
        {...props}
      >
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-card shadow-sm"
          onPointerDown={() => setHeld(true)}
          onPointerUp={() => setHeld(false)}
          onPointerLeave={() => setHeld(false)}
        >
          {s ? (
            <AnimatePresence mode="sync">
              <motion.img
                key={mod(index, n)}
                src={s.src}
                alt={s.alt}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={t}
              />
            </AnimatePresence>
          ) : null}
          <div className="absolute inset-x-0 top-0 px-3 pb-10 pt-2.5 bg-black/30">
            <div className="flex gap-1">
              {slides.map((_, i) => (
                <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                  {i < mod(index, Math.max(n, 1)) ? <span className="block h-full w-full bg-white" /> : null}
                  {i === mod(index, Math.max(n, 1)) ? (
                    reduce ? (
                      <span className="block h-full w-full bg-white" />
                    ) : (
                      <motion.span className="block h-full w-full origin-left bg-white" style={{ scaleX: progress }} />
                    )
                  ) : null}
                </span>
              ))}
            </div>
            {brand ? (
              <div className="mt-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[9px] font-black text-foreground">
                  {brand.initials}
                </span>
                <span className="text-[11px] font-bold text-white">{brand.name}</span>
                {brand.meta ? <span className="text-[10px] text-white/70">{brand.meta}</span> : null}
              </div>
            ) : null}
          </div>
          {s ? (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-3 pb-2.5 pt-10 bg-black/32">
              <span className="text-sm font-bold text-white">{s.title ?? s.alt}</span>
              {s.tag ? <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{s.tag}</span> : null}
            </div>
          ) : null}
          <div className="absolute left-2 top-1/2 -translate-y-1/2" onPointerDown={(e) => e.stopPropagation()}>
            <CircleBtn onClick={() => go(-1)} label="Previous story" disabled={n === 0}>
              <ChevronLeftIcon />
            </CircleBtn>
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2" onPointerDown={(e) => e.stopPropagation()}>
            <CircleBtn onClick={() => go(1)} label="Next story" disabled={n === 0}>
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
StoriesProgressCarousel.displayName = "StoriesProgressCarousel";

export { StoriesProgressCarousel };
