"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface DynamicGridGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; the hovered one grows its row and column. */
  slides: readonly CarouselSlide[];
  /** Photos per row. */
  columns?: number;
  /** Growth factor for the active row / column. */
  grow?: number;
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Hovered photo grows its row and column. */
const DynamicGridGallery = React.forwardRef<HTMLElement, DynamicGridGalleryProps>(
  ({ slides, columns = 3, grow = 2.2, hint = "Hover a photo - its row and column take the stage.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [hot, setHot] = React.useState<number | null>(null);
    const tr = reduce ? ({ duration: 0 } as const) : SPRING;
    const rowCount = Math.ceil(slides.length / columns);
    const rowOf = (i: number) => Math.floor(i / columns);
    const colOf = (i: number) => i % columns;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Dynamic grid gallery"}
        {...props}
      >
        <div className="flex h-[400px] flex-col gap-2 sm:h-[440px]">
          {Array.from({ length: rowCount }).map((_, r) => (
            <motion.div
              key={r}
              className="flex min-h-0 gap-2"
              initial={false}
              animate={{ flexGrow: hot !== null && rowOf(hot) === r ? grow : 1 }}
              transition={tr}
              style={{ flexBasis: 0 }}
            >
              {slides.slice(r * columns, r * columns + columns).map((ph, k) => {
                const i = r * columns + k;
                return (
                  <motion.button
                    key={i}
                    type="button"
                    className="group relative min-w-0 overflow-hidden rounded-md border border-border bg-card text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    initial={false}
                    animate={{ flexGrow: hot !== null && colOf(hot) === colOf(i) ? grow : 1 }}
                    transition={tr}
                    style={{ flexBasis: 0 }}
                    onMouseEnter={() => setHot(i)}
                    onMouseLeave={() => setHot(null)}
                    onFocus={() => setHot(i)}
                    onBlur={() => setHot(null)}
                    aria-label={ph.title ?? ph.alt}
                  >
                    <img src={ph.src} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                    <span
                      className={cn(
                        "absolute inset-x-0 bottom-0 p-2 text-[11px] font-semibold text-white transition-opacity duration-200 bg-black/35",
                        hot === i ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {ph.title ?? ph.alt}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
DynamicGridGallery.displayName = "DynamicGridGallery";

export { DynamicGridGallery };
