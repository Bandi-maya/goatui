"use client";

import * as React from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, clamp, type CarouselSlide } from "./carousel-shared";

export interface DepthOfFieldGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos in the strip; only the centre stays sharp. */
  slides: readonly CarouselSlide[];
  /** Strip step in px (card width + gap). */
  step?: number;
  /** Initially focused index. */
  defaultIndex?: number;
  /** Called when the focused photo changes. */
  onIndexChange?: (index: number) => void;
  /** Helper line under the strip; empty string hides it. */
  hint?: string;
}

/** Drag sideways; focus follows the centre frame. */
const DepthOfFieldGallery = React.forwardRef<HTMLElement, DepthOfFieldGalleryProps>(
  ({ slides, step = 188, defaultIndex = 0, onIndexChange, hint = "Drag sideways - focus follows the centre frame.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(defaultIndex);
    const x = useMotionValue(-defaultIndex * step);
    const n = slides.length;
    const t = reduce ? { duration: 0 } : SPRING;

    useMotionValueEvent(x, "change", (v) => {
      setIndex((i) => {
        const next = clamp(Math.round(-v / step), 0, Math.max(n - 1, 0));
        if (next !== i) onIndexChange?.(next);
        return next;
      });
    });

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Depth of field gallery"}
        {...props}
      >
        <div className="overflow-hidden rounded-md border border-border bg-card py-5">
          <motion.div
            className="flex w-max cursor-grab items-center gap-3 px-[26%] active:cursor-grabbing"
            drag="x"
            style={{ x }}
            dragConstraints={{ left: -(Math.max(n - 1, 0)) * step, right: 0 }}
            dragElastic={0.06}
            animate={{ x: -index * step }}
            transition={t}
          >
            {slides.map((p, i) => {
              const on = i === index;
              return (
                <figure key={i} className="m-0 w-[180px] shrink-0" aria-hidden={!on}>
                  <img
                    src={p.src}
                    alt={on ? p.alt : ""}
                    loading="lazy"
                    draggable={false}
                    className={cn(
                      "h-[120px] w-full rounded-md border border-border object-cover transition-all duration-300",
                      on ? "scale-100 opacity-100 blur-0" : "scale-90 opacity-60 blur-[3px]"
                    )}
                  />
                  <figcaption
                    className={cn(
                      "mt-1.5 text-center text-[11px] font-semibold transition-opacity",
                      on ? "text-foreground" : "text-transparent"
                    )}
                  >
                    {p.title ?? p.alt}
                  </figcaption>
                </figure>
              );
            })}
          </motion.div>
        </div>
        {hint ? <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
DepthOfFieldGallery.displayName = "DepthOfFieldGallery";

export { DepthOfFieldGallery };
