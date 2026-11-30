"use client";

import * as React from "react";
import { motion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  Dots,
  ChevronLeftIcon,
  ChevronRightIcon,
  pad2,
  useCarouselIndex,
  useT,
  SOFT,
  type CarouselSlide,
} from "./carousel-shared";

export interface ParallaxCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Full-bleed slides with a parallax image shift while dragging. */
  slides: readonly CarouselSlide[];
  /** Controlled active index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active slide changes. */
  onIndexChange?: (index: number) => void;
}

/** Drag track where the image counter-shifts for a parallax feel. */
const ParallaxCarousel = React.forwardRef<HTMLElement, ParallaxCarouselProps>(
  ({ slides, index, defaultIndex, onIndexChange, className, ...props }, ref) => {
    const n = slides.length;
    const [current, go] = useCarouselIndex(n, { index, defaultIndex, onIndexChange });
    const t = useT(SOFT);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Parallax carousel"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
          <motion.div
            className="flex"
            animate={{ x: `${-current * 100}%` }}
            transition={t}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info: PanInfo) => {
              if (info.offset.x < -70 || info.velocity.x < -500) go(current + 1);
              else if (info.offset.x > 70 || info.velocity.x > 500) go(current - 1);
            }}
          >
            {slides.map((s, i) => (
              <div key={i} className="relative w-full shrink-0 overflow-hidden">
                <motion.img
                  src={s.src}
                  alt={s.alt}
                  draggable={false}
                  loading="lazy"
                  className="aspect-[16/9] w-full scale-[1.14] object-cover sm:aspect-[2/1]"
                  animate={{ x: i === current ? 0 : i < current ? -36 : 36 }}
                  transition={t}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pt-14 sm:p-5 sm:pt-16 bg-black/35">
                  <div className="min-w-0">
                    {s.tag && (
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">{s.tag}</p>
                    )}
                    {s.title && (
                      <p className="truncate text-base font-bold text-white sm:text-lg">{s.title}</p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-white/80">
                    {pad2(i + 1)} / {pad2(n)}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
          <div className="absolute right-3 top-3 flex gap-2 sm:right-4 sm:top-4">
            <CircleBtn
              label="Previous slide"
              onClick={() => go(current - 1)}
              className="border-white/20 bg-black/35 text-white hover:bg-black/50"
            >
              <ChevronLeftIcon />
            </CircleBtn>
            <CircleBtn
              label="Next slide"
              onClick={() => go(current + 1)}
              className="border-white/20 bg-black/35 text-white hover:bg-black/50"
            >
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
        <div className="mt-4">
          <Dots count={n} index={current} onPick={go} />
        </div>
      </section>
    );
  }
);
ParallaxCarousel.displayName = "ParallaxCarousel";

export { ParallaxCarousel };
