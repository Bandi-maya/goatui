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

export interface DepthCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides; the centred one is sharp, neighbours blur and fade. */
  slides: readonly CarouselSlide[];
  /** Called when the sharp slide changes. */
  onIndexChange?: (index: number) => void;
}

/** Depth-of-field carousel: centre sharp, sides blur. */
const DepthCarousel = React.forwardRef<HTMLElement, DepthCarouselProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const t = useT();
    const [index, setIndex] = React.useState(0);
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
        aria-label={props["aria-label"] ?? "Depth of field carousel"}
        {...props}
      >
        <div className="relative h-64 touch-pan-y overflow-hidden rounded-md [perspective:1000px] sm:h-72">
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
                  className="absolute inset-y-4 left-1/2 w-[68%] max-w-sm overflow-hidden rounded-md border border-border bg-card shadow-sm"
                  initial={false}
                  animate={{
                    x: "-50%",
                    translateX: off * 150,
                    scale: 1 - Math.min(a * 0.12, 0.3),
                    opacity: 1 - Math.min(a * 0.25, 0.6),
                    filter: `blur(${Math.min(a * 2.5, 6)}px)`,
                    zIndex: 20 - a,
                  }}
                  transition={t}
                  aria-hidden={off !== 0}
                >
                  <img src={s.src} alt={off === 0 ? s.alt : ""} className="h-full w-full object-cover" draggable={false} />
                  {s.title ? (
                    <figcaption className="absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
                      {s.title}{s.tag ? ` · ${s.tag}` : ""}
                    </figcaption>
                  ) : null}
                </motion.figure>
              );
            })}
          </motion.div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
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
DepthCarousel.displayName = "DepthCarousel";

export { DepthCarousel };
