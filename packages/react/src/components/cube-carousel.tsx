"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronUpIcon,
  ChevronDownIcon,
  Dots,
  mod,
  useT,
  SOFT,
  type CarouselSlide,
} from "./carousel-shared";

const CUBE_H = 224; /* px, matches h-56 */

export interface CubeCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Slides used as cube faces (four recommended). */
  slides: readonly CarouselSlide[];
  /** Called when the visible face changes. */
  onIndexChange?: (index: number) => void;
}

/** 3D cube that tumbles between faces. */
const CubeCarousel = React.forwardRef<HTMLElement, CubeCarouselProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const [face, setFace] = React.useState(0);
    const t = useT(SOFT);
    const n = slides.length;

    const go = (d: number) => {
      setFace((f) => {
        const next = f + d;
        if (n > 0 && mod(next, n) !== mod(f, n)) onIndexChange?.(mod(next, n));
        return next;
      });
    };

    return (
      <section
        ref={ref}
        className={cn("flex w-full max-w-sm select-none flex-col items-center gap-4", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Cube carousel"}
        {...props}
      >
        <div className="relative h-56 w-full overflow-hidden rounded-md border border-border bg-card shadow-sm [perspective:900px]">
          <motion.div
            className="absolute inset-0"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateX: -face * 90 }}
            transition={t}
          >
            {slides.map((s, i) => (
              <figure
                key={i}
                className="absolute inset-0 m-0"
                style={{ transform: `rotateX(${i * 90}deg) translateZ(${CUBE_H / 2}px)`, backfaceVisibility: "hidden" }}
              >
                <img src={s.src} alt={s.alt} className="h-full w-full object-cover" draggable={false} />
                {s.title ? (
                  <figcaption className="absolute bottom-2 left-2 rounded-md bg-background/85 px-2 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                    {s.title}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </motion.div>
        </div>
        <div className="flex items-center gap-3">
          <CircleBtn onClick={() => go(-1)} label="Previous side">
            <ChevronUpIcon />
          </CircleBtn>
          <Dots count={n} index={mod(face, Math.max(n, 1))} onPick={(i) => go(i - mod(face, Math.max(n, 1)))} />
          <CircleBtn onClick={() => go(1)} label="Next side">
            <ChevronDownIcon />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
CubeCarousel.displayName = "CubeCarousel";

export { CubeCarousel };
