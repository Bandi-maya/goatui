"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, pad2, type CarouselSlide } from "./carousel-shared";

export interface MomentumDragCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards in the free-drag strip. */
  slides: readonly CarouselSlide[];
}

/** Free drag with inertia, soft edge fade and a progress bar. */
const MomentumDragCarousel = React.forwardRef<HTMLElement, MomentumDragCarouselProps>(
  ({ slides, className, ...props }, ref) => {
    const wrap = React.useRef<HTMLDivElement>(null);
    const [bound, setBound] = React.useState(0);
    const x = useMotionValue(0);
    const [prog, setProg] = React.useState(0);
    const reduce = useReducedMotion();

    React.useEffect(() => {
      const el = wrap.current;
      if (!el) return;
      const measure = () => setBound(Math.max(0, el.scrollWidth - el.clientWidth));
      measure();
      if (typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    React.useEffect(() => {
      const un = x.on("change", (v) => setProg(bound ? clamp(-v / bound, 0, 1) : 0));
      return un;
    }, [x, bound]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Momentum drag carousel"}
        {...props}
      >
        <div
          ref={wrap}
          className="overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_28px,black_calc(100%-28px),transparent)] max-sm:[mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]"
        >
          <motion.div
            className="flex w-max cursor-grab gap-3 active:cursor-grabbing sm:gap-4"
            drag="x"
            dragConstraints={{ left: -bound, right: 0 }}
            dragTransition={{ power: 0.28, timeConstant: reduce ? 0 : 180 }}
            style={{ x }}
          >
            {slides.map((s, i) => (
              <figure
                key={i}
                className="w-52 shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-60"
              >
                <img src={s.src} alt={s.alt} draggable={false} loading="lazy" className="aspect-[8/5] w-full object-cover" />
                <figcaption className="flex items-center justify-between gap-2 p-3">
                  {s.title && <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>}
                  <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
        <div className="mx-auto mt-4 h-1 w-36 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-150"
            style={{ width: `${12 + prog * 88}%` }}
          />
        </div>
      </section>
    );
  }
);
MomentumDragCarousel.displayName = "MomentumDragCarousel";

export { MomentumDragCarousel };
