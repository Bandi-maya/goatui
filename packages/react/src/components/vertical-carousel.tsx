"use client";

import * as React from "react";
import { motion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronUpIcon,
  ChevronDownIcon,
  pad2,
  useCarouselIndex,
  useT,
  SOFT,
  type CarouselSlide,
} from "./carousel-shared";

export interface VerticalCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides moved through with the wheel, drag, or the rail buttons. */
  slides: readonly CarouselSlide[];
  /** Controlled active index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active slide changes. */
  onIndexChange?: (index: number) => void;
}

/** Vertical wheel / drag carousel with a numbered rail. */
const VerticalCarousel = React.forwardRef<HTMLElement, VerticalCarouselProps>(
  ({ slides, index, defaultIndex, onIndexChange, className, ...props }, ref) => {
    const n = slides.length;
    const t = useT(SOFT);
    const lock = React.useRef(0);
    const [current, goBase] = useCarouselIndex(n, { index, defaultIndex, onIndexChange });

    const go = React.useCallback(
      (i: number) => {
        const now = Date.now();
        if (now - lock.current < 350) return;
        lock.current = now;
        goBase(i);
      },
      [goBase]
    );

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-2xl items-stretch gap-3 select-none sm:gap-4", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Vertical carousel"}
        {...props}
      >
        <div
          className="relative min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-card shadow-sm"
          onWheel={(e) => go(current + (e.deltaY > 0 ? 1 : -1))}
        >
          <motion.div
            className="flex h-[300px] flex-col sm:h-[400px]"
            animate={{ y: `${-current * 100}%` }}
            transition={t}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info: PanInfo) => {
              if (info.offset.y < -60 || info.velocity.y < -450) go(current + 1);
              else if (info.offset.y > 60 || info.velocity.y > 450) go(current - 1);
            }}
          >
            {slides.map((s, i) => (
              <div key={i} className="relative h-full w-full shrink-0">
                <img src={s.src} alt={s.alt} draggable={false} loading="lazy" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-black/35">
                  {s.title && <p className="text-sm font-semibold text-white">{s.title}</p>}
                  {s.tag && <p className="text-xs text-white/70">{s.tag}</p>}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        <div className="flex shrink-0 flex-col items-center justify-between py-1">
          <CircleBtn label="Previous slide" onClick={() => go(current - 1)}>
            <ChevronUpIcon />
          </CircleBtn>
          <div className="flex flex-col gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current}
                onClick={() => go(i)}
                className={cn(
                  "text-[11px] font-semibold tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === current ? "text-primary" : "text-muted-foreground/50 hover:text-muted-foreground"
                )}
              >
                {pad2(i + 1)}
              </button>
            ))}
          </div>
          <CircleBtn label="Next slide" onClick={() => go(current + 1)}>
            <ChevronDownIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
VerticalCarousel.displayName = "VerticalCarousel";

export { VerticalCarousel };
