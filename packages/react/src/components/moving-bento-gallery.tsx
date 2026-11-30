"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface MovingBentoGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Tiles that trade places (five fill the default grid). */
  slides: readonly CarouselSlide[];
  /** Milliseconds between shuffles. */
  interval?: number;
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Photo tiles trade places on a timer; the grid never sits still. */
const MovingBentoGallery = React.forwardRef<HTMLElement, MovingBentoGalleryProps>(
  ({ slides, interval = 2800, hint = "Tiles trade places every few seconds. The grid never sits still.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [order, setOrder] = React.useState<number[]>(() => slides.map((_, i) => i));

    React.useEffect(() => {
      if (reduce || slides.length === 0) return;
      const id = setInterval(() => {
        setOrder((o) => {
          const n = [...o];
          const first = n.shift();
          if (first !== undefined) n.push(first);
          return n;
        });
      }, interval);
      return () => clearInterval(id);
    }, [reduce, interval, slides.length]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Moving bento gallery"}
        {...props}
      >
        <div className="grid auto-rows-[86px] grid-cols-4 gap-2.5 sm:auto-rows-[120px] sm:gap-3">
          {order.map((pi, pos) => {
            const p = slides[pi];
            if (!p) return null;
            return (
              <motion.figure
                key={pi}
                layout
                transition={reduce ? { duration: 0 } : SPRING}
                className={cn(
                  "relative m-0 overflow-hidden rounded-md border border-border bg-card",
                  pos === 0 && "col-span-2 row-span-2"
                )}
              >
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" draggable={false} />
                <figcaption className="absolute bottom-1.5 left-1.5 rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {p.title ?? p.alt}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
        {hint ? <p className="mt-2 text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
MovingBentoGallery.displayName = "MovingBentoGallery";

export { MovingBentoGallery };
