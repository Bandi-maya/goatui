"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  mod,
  type CarouselSlide,
} from "./carousel-shared";

export interface FlipCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards revealed one flip at a time. */
  slides: readonly CarouselSlide[];
  /** Called when the visible card changes. */
  onIndexChange?: (index: number) => void;
}

/** Card flips over to reveal the next slide. */
const FlipCarousel = React.forwardRef<HTMLElement, FlipCarouselProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [flips, setFlips] = React.useState(0);
    const n = slides.length;
    const parity = mod(flips, 2);
    const front = n > 0 ? slides[mod(flips + (parity === 0 ? 0 : 1), n)] : undefined;
    const back = n > 0 ? slides[mod(flips + (parity === 1 ? 0 : 1), n)] : undefined;
    const t = reduce ? { duration: 0 } : { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const };

    const flip = (d: number) => {
      setFlips((f) => {
        const next = f + d;
        if (n > 0 && mod(next, n) !== mod(f, n)) onIndexChange?.(mod(next, n));
        return next;
      });
    };

    const face = (s: CarouselSlide | undefined) => {
      if (!s) return <figure className="absolute inset-0 m-0 overflow-hidden rounded-md border border-border bg-card" />;
      return (
        <figure className="absolute inset-0 m-0 overflow-hidden rounded-md border border-border bg-card" style={{ backfaceVisibility: "hidden" }}>
          <img src={s.src} alt={s.alt} className="h-full w-full object-cover" draggable={false} />
          {s.title || s.tag ? (
            <figcaption className="absolute inset-x-0 bottom-0 p-3 pt-8 bg-black/30">
              {s.title ? <p className="text-sm font-bold text-white">{s.title}</p> : null}
              {s.tag ? <p className="text-[11px] text-white/75">{s.tag}</p> : null}
            </figcaption>
          ) : null}
        </figure>
      );
    };

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-[260px] select-none flex-col items-center gap-4", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Flip carousel"}
        {...props}
      >
        <div className="relative h-[320px] w-full [perspective:1100px]">
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} animate={{ rotateY: flips * 180 }} transition={t}>
            {face(front)}
            <div className="absolute inset-0" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
              {face(back)}
            </div>
          </motion.div>
        </div>
        <div className="flex items-center gap-3">
          <CircleBtn onClick={() => flip(-1)} label="Previous card" disabled={n === 0}>
            <ChevronLeftIcon />
          </CircleBtn>
          <span className="w-12 text-center text-xs font-semibold tabular-nums text-muted-foreground">
            {n > 0 ? `${mod(flips, n) + 1} / ${n}` : "0 / 0"}
          </span>
          <CircleBtn onClick={() => flip(1)} label="Next card" disabled={n === 0}>
            <ChevronRightIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
FlipCarousel.displayName = "FlipCarousel";

export { FlipCarousel };
