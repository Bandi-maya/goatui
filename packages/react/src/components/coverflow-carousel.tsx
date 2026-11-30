"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  Dots,
  ChevronLeftIcon,
  ChevronRightIcon,
  clamp,
  mod,
  useCarouselIndex,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface CoverflowCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards on the 3D ring. */
  slides: readonly CarouselSlide[];
  /** Controlled focused index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the focused card changes. */
  onIndexChange?: (index: number) => void;
}

/** 3D coverflow; clicking a side card brings it into focus. */
const CoverflowCarousel = React.forwardRef<HTMLElement, CoverflowCarouselProps>(
  ({ slides, index, defaultIndex, onIndexChange, className, ...props }, ref) => {
    const n = slides.length;
    const [current, go] = useCarouselIndex(n, { index, defaultIndex, onIndexChange, wrap: true });
    const t = useT();

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none outline-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Coverflow carousel"}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(current - 1);
          if (e.key === "ArrowRight") go(current + 1);
        }}
        {...props}
      >
        <div className="relative h-[260px] [perspective:1100px] sm:h-[340px]">
          {slides.map((s, i) => {
            const off = i - current;
            const wrapped = n === 0 ? 0 : ((off + n / 2 + n) % n) - n / 2;
            const d = clamp(wrapped, -2.5, 2.5);
            const active = d === 0;
            return (
              <motion.button
                key={i}
                type="button"
                aria-label={`${s.title ?? s.alt}${active ? ", current slide" : ""}`}
                onClick={() => go(i)}
                initial={false}
                animate={{
                  x: `${d * 62}%`,
                  z: active ? 60 : -Math.abs(d) * 130,
                  rotateY: clamp(d * -38, -55, 55),
                  scale: active ? 1 : 0.86 - Math.abs(d) * 0.04,
                  opacity: Math.abs(d) > 2 ? 0 : 1,
                  zIndex: 20 - Math.round(Math.abs(d) * 4),
                }}
                transition={t}
                className="absolute left-1/2 top-1/2 block w-[220px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md border border-border bg-card shadow-lg sm:w-[280px]"
                style={{ transformStyle: "preserve-3d" }}
              >
                <img
                  src={s.src}
                  alt=""
                  draggable={false}
                  className="aspect-[7/8] w-full object-cover"
                  loading="lazy"
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-3 pt-8 text-left transition-opacity bg-black/35",
                    active ? "opacity-100" : "opacity-0"
                  )}
                >
                  {s.title && <span className="block text-sm font-semibold text-white">{s.title}</span>}
                  {s.tag && <span className="block text-xs text-white/70">{s.tag}</span>}
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-center gap-4">
          <CircleBtn label="Previous slide" onClick={() => go(current - 1)}>
            <ChevronLeftIcon />
          </CircleBtn>
          <Dots count={n} index={current} onPick={go} />
          <CircleBtn label="Next slide" onClick={() => go(current + 1)}>
            <ChevronRightIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
CoverflowCarousel.displayName = "CoverflowCarousel";

export { CoverflowCarousel };
