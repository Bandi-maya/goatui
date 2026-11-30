"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

const DIAMOND_CLIP = "[clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]";

export interface DiamondGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos laid out 2 / 3 / 2 per row. */
  slides: readonly CarouselSlide[];
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Diamond-clipped grid with a staggered scroll-in. */
const DiamondGallery = React.forwardRef<HTMLElement, DiamondGalleryProps>(
  ({ slides, hint = "Diamonds land one by one as they scroll into view.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const rows = React.useMemo(() => {
      const out: CarouselSlide[][] = [];
      const pattern = [2, 3];
      let i = 0, k = 0;
      while (i < slides.length) {
        const take = pattern[k % pattern.length];
        out.push(slides.slice(i, i + take) as CarouselSlide[]);
        i += take;
        k += 1;
      }
      return out;
    }, [slides]);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Diamond gallery"}
        {...props}
      >
        <div className="flex flex-col items-center py-8">
          {rows.map((row, ri) => (
            <div key={ri} className="-my-6 flex justify-center gap-5 sm:-my-9 sm:gap-11">
              {row.map((p, ci) => (
                <motion.figure
                  key={`${ri}-${ci}`}
                  initial={reduce ? false : { opacity: 0, scale: 0.55 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : (ri + ci) * 0.09 }}
                  className="group relative m-0 h-24 w-24 sm:h-40 sm:w-40"
                >
                  <div className={cn("h-full w-full overflow-hidden border-border bg-muted", DIAMOND_CLIP)}>
                    <img
                      src={p.src}
                      alt={p.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
                    />
                  </div>
                </motion.figure>
              ))}
            </div>
          ))}
        </div>
        {hint ? <p className="text-center text-xs text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
DiamondGallery.displayName = "DiamondGallery";

export { DiamondGallery };
