"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface PolaroidFanGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Prints in the pile (odd counts look best). */
  slides: readonly CarouselSlide[];
  /** Helper line under the pile; empty string hides it. */
  hint?: string;
}

/** Pile fans into an arc on hover or focus, like a hand of cards. */
const PolaroidFanGallery = React.forwardRef<HTMLElement, PolaroidFanGalleryProps>(
  ({ slides, hint = "Hover the pile - the prints fan out like a hand of cards.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const mid = (slides.length - 1) / 2;
    const tr = reduce ? ({ duration: 0.15 } as const) : SPRING;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Polaroid fan gallery"}
        {...props}
      >
        <motion.div
          className="relative mx-auto h-60 w-full max-w-sm sm:h-72"
          initial="pile"
          animate="pile"
          whileHover="fan"
          whileFocus="fan"
          tabIndex={0}
          role="group"
          aria-label="Photo pile; focus to fan the prints"
        >
          {slides.map((ph, i) => {
            const off = i - mid;
            return (
              <div key={i} className="absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%)", zIndex: i }}>
                <motion.figure
                  className="m-0 w-28 rounded-md border border-border bg-card p-1.5 pb-5 shadow-md sm:w-32"
                  style={{ originX: 0.5, originY: 1.35 }}
                  variants={{
                    pile: { x: off * 3, y: 0, rotate: reduce ? 0 : off * 2.5, transition: tr },
                    fan: { x: off * 26, y: Math.abs(off) * 4, rotate: reduce ? 0 : off * 8, transition: tr },
                  }}
                >
                  <img src={ph.src} alt={ph.alt} className="h-20 w-full rounded-[4px] object-cover sm:h-24" draggable={false} />
                  <figcaption className="mt-1 truncate text-center text-[9px] font-medium text-muted-foreground">
                    {ph.title ?? ph.alt}
                  </figcaption>
                </motion.figure>
              </div>
            );
          })}
        </motion.div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
PolaroidFanGallery.displayName = "PolaroidFanGallery";

export { PolaroidFanGallery };
