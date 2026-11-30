"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { SPRING, type CarouselSlide } from "./carousel-shared";

export interface FluidExpandingGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; tapping one opens it to a 2x2 cell. */
  slides: readonly CarouselSlide[];
  /** Helper line under the grid; empty string hides it. */
  hint?: string;
}

/** Tap a photo to open it; tap again to fold it back into the grid. */
const FluidExpandingGallery = React.forwardRef<HTMLElement, FluidExpandingGalleryProps>(
  ({ slides, hint = "Tap a photo to open it; tap again to fold it back into the grid.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState<number | null>(null);
    const t = reduce ? { duration: 0.15 } : SPRING;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Expanding photo grid"}
        {...props}
      >
        <div
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
          style={{ gridAutoRows: "clamp(6.5rem, 22vw, 9.5rem)", gridAutoFlow: "dense" }}
        >
          {slides.map((p, i) => {
            const open = active === i;
            return (
              <motion.button
                key={p.src}
                type="button"
                layout
                transition={t}
                aria-expanded={open}
                aria-label={open ? `Collapse ${p.title ?? p.alt}` : `Expand ${p.title ?? p.alt}`}
                onClick={() => setActive(open ? null : i)}
                className={cn(
                  "group relative overflow-hidden rounded-md border border-border bg-muted text-left shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  open && "col-span-2 row-span-2"
                )}
              >
                <motion.img
                  layout
                  transition={t}
                  src={p.src}
                  alt={p.alt}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-2.5 pb-2 pt-7 transition-opacity duration-300 bg-black/30",
                    open ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  )}
                >
                  <span className="min-w-0 truncate text-[11px] font-semibold text-white">{p.title ?? p.alt}</span>
                  {p.tag ? <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{p.tag}</span> : null}
                </span>
              </motion.button>
            );
          })}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
FluidExpandingGallery.displayName = "FluidExpandingGallery";

export { FluidExpandingGallery };
