"use client";

import * as React from "react";
import { motion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  Dots,
  mod,
  useT,
  type CarouselSlide,
} from "./carousel-shared";

export interface CurveCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Cards riding the arc. */
  slides: readonly CarouselSlide[];
  /** Initially centred card (uncontrolled). */
  defaultIndex?: number;
  /** Called when the centred card changes. */
  onIndexChange?: (index: number) => void;
}

/** Cards ride an arc; edges dip and tilt. */
const CurveCarousel = React.forwardRef<HTMLElement, CurveCarouselProps>(
  ({ slides, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
    const t = useT();
    const [index, setIndex] = React.useState(defaultIndex);
    const n = slides.length;

    const go = (d: number) => {
      if (n === 0) return;
      setIndex((i) => {
        const v = mod(i + d, n);
        if (v !== i) onIndexChange?.(v);
        return v;
      });
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Curved carousel"}
        {...props}
      >
        <div className="relative h-72 touch-pan-y overflow-hidden rounded-md">
          <motion.div
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_e, info: PanInfo) => {
              if (info.offset.x < -60 || info.velocity.x < -400) go(1);
              else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
            }}
          >
            {slides.map((s, i) => {
              const off = i - index;
              const a = Math.abs(off);
              return (
                <motion.figure
                  key={i}
                  className="absolute left-1/2 top-5 w-44 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-52"
                  initial={false}
                  animate={{
                    x: "-50%",
                    translateX: off * 118,
                    translateY: a * a * 13,
                    rotate: off * 7,
                    scale: 1 - Math.min(a * 0.09, 0.27),
                    opacity: 1 - Math.min(a * 0.22, 0.55),
                    zIndex: 20 - a,
                  }}
                  transition={t}
                  aria-hidden={off !== 0}
                >
                  <img src={s.src} alt={off === 0 ? s.alt : ""} className="h-40 w-full object-cover sm:h-44" draggable={false} />
                  {s.title ? (
                    <figcaption className="p-2 text-center text-[11px] font-semibold text-foreground">{s.title}</figcaption>
                  ) : null}
                </motion.figure>
              );
            })}
          </motion.div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-3">
          <CircleBtn onClick={() => go(-1)} label="Previous slide" disabled={n === 0}>
            <ChevronLeftIcon size={18} />
          </CircleBtn>
          <Dots count={n} index={index} onPick={(i) => { setIndex(i); onIndexChange?.(i); }} />
          <CircleBtn onClick={() => go(1)} label="Next slide" disabled={n === 0}>
            <ChevronRightIcon size={18} />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
CurveCarousel.displayName = "CurveCarousel";

export { CurveCarousel };
