"use client";

import * as React from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  mod,
  useT,
  SOFT,
  type CarouselSlide,
} from "./carousel-shared";

export interface RingCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Panels arranged on the 3D ring. */
  slides: readonly CarouselSlide[];
  /** Ring radius in px. */
  radius?: number;
  /** Called when the front panel changes. */
  onIndexChange?: (index: number) => void;
}

/** 3D ring; drag or use the chevrons to spin. */
const RingCarousel = React.forwardRef<HTMLElement, RingCarouselProps>(
  ({ slides, radius = 180, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [step, setStep] = React.useState(0);
    const t = useT(SOFT);
    const n = slides.length;
    const angle = n > 0 ? 360 / n : 0;
    const front = n > 0 ? mod(step, n) : 0;

    const spin = (d: number) => {
      setStep((s) => {
        const next = s + d;
        if (n > 0 && mod(next, n) !== mod(s, n)) onIndexChange?.(mod(next, n));
        return next;
      });
    };

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-sm select-none flex-col items-center gap-4", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Ring carousel"}
        {...props}
      >
        <div className="relative h-[240px] w-full overflow-hidden rounded-md border border-border bg-card shadow-sm [perspective:950px]">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative h-36 w-28"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: -step * angle }}
              transition={t}
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_e, info: PanInfo) => {
                if (info.offset.x < -40) spin(1);
                else if (info.offset.x > 40) spin(-1);
              }}
            >
              {slides.map((s, i) => (
                <div
                  key={i}
                  className="absolute inset-0 overflow-hidden rounded-md border border-border bg-muted"
                  style={{ transform: `rotateY(${i * angle}deg) translateZ(${radius}px)`, backfaceVisibility: "hidden" }}
                >
                  <img src={s.src} alt={s.alt} className="h-full w-full object-cover" draggable={false} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <CircleBtn onClick={() => spin(-1)} label="Previous panel">
            <ChevronLeftIcon />
          </CircleBtn>
          <span className="w-12 text-center text-xs font-semibold tabular-nums text-muted-foreground">
            {n > 0 ? `${front + 1} / ${n}` : "0 / 0"}
          </span>
          <CircleBtn onClick={() => spin(1)} label="Next panel">
            <ChevronRightIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
RingCarousel.displayName = "RingCarousel";

export { RingCarousel };
