"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

const COL_CLASS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
};

export interface GridMorphGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Tiles that morph between column counts. */
  slides: readonly CarouselSlide[];
  /** Column counts offered by the switcher. */
  columns?: readonly (2 | 3 | 4)[];
  /** Initial column count. */
  defaultColumns?: 2 | 3 | 4;
  /** Called when the column count changes. */
  onColumnsChange?: (columns: number) => void;
}

/** 2/3/4-up grid with a spring layout morph. */
const GridMorphGallery = React.forwardRef<HTMLElement, GridMorphGalleryProps>(
  ({ slides, columns = [2, 3, 4], defaultColumns = 3, onColumnsChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [cols, setCols] = React.useState<2 | 3 | 4>(defaultColumns);

    const pick = (c: 2 | 3 | 4) => {
      setCols(c);
      if (c !== cols) onColumnsChange?.(c);
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Grid morph gallery"}
        {...props}
      >
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-muted-foreground">{cols}-up grid</p>
          <div className="flex gap-1.5">
            {columns.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pick(c)}
                aria-pressed={cols === c}
                aria-label={`${c} columns`}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md border text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  cols === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className={cn("grid gap-3", COL_CLASS[cols])}>
          {slides.map((p, i) => (
            <motion.div
              key={i}
              layout
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 350, damping: 30 }}
              className="aspect-square overflow-hidden rounded-md border border-border bg-muted"
            >
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" />
            </motion.div>
          ))}
        </div>
      </section>
    );
  }
);
GridMorphGallery.displayName = "GridMorphGallery";

export { GridMorphGallery };
