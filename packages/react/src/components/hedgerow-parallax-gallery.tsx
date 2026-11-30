"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface HedgerowParallaxGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos split across three columns. */
  slides: readonly CarouselSlide[];
  /** Column drift ranges in px [top, bottom]. */
  drifts?: readonly [number, number, number];
  /** Helper line under the columns; empty string hides it. */
  hint?: string;
}

/** Three columns drift at different speeds as the page scrolls. */
const HedgerowParallaxGallery = React.forwardRef<HTMLElement, HedgerowParallaxGalleryProps>(
  ({ slides, drifts = [-46, 52, -84], hint = "Scroll the page - the three columns drift at their own pace.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: innerRef, offset: ["start end", "end start"] });
    const y1 = useTransform(scrollYProgress, [0, 1], [0, drifts[0]]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, drifts[1]]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, drifts[2]]);
    const ys = [y1, y2, y3];
    const cols = React.useMemo(() => {
      const out: CarouselSlide[][] = [[], [], []];
      slides.forEach((s, i) => out[i % 3].push(s));
      return out;
    }, [slides]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Parallax columns gallery"}
        {...props}
      >
        <div ref={innerRef} className="grid grid-cols-3 gap-2 overflow-hidden rounded-md sm:gap-3">
          {cols.map((col, c) => (
            <motion.div key={c} className="flex flex-col gap-2 sm:gap-3" style={{ y: reduce ? 0 : ys[c] }}>
              {col.map((ph, i) => (
                <figure key={i} className="m-0 overflow-hidden rounded-md border border-border bg-card">
                  <img src={ph.src} alt={ph.alt} className="h-32 w-full object-cover sm:h-44" draggable={false} />
                  <figcaption className="truncate p-1.5 text-[10px] font-medium text-muted-foreground">{ph.title ?? ph.alt}</figcaption>
                </figure>
              ))}
            </motion.div>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
HedgerowParallaxGallery.displayName = "HedgerowParallaxGallery";

export { HedgerowParallaxGallery };
