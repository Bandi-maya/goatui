"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, noScrollBar, pad2, type CarouselSlide } from "./carousel-shared";

function Sprockets() {
  return (
    <div className="flex justify-between gap-1 px-2" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="h-2 w-3 shrink-0 rounded-[2px] bg-background/80" />
      ))}
    </div>
  );
}

export interface FilmRollGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; frames on a 35mm strip enlarge below when clicked. */
  slides: readonly CarouselSlide[];
  /** Called when the enlarged frame changes. */
  onIndexChange?: (index: number) => void;
}

/** A 35mm film strip: sprocket holes, snap scroll, click a frame to enlarge it below. */
const FilmRollGallery = React.forwardRef<HTMLElement, FilmRollGalleryProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [sel, setSel] = React.useState(0);
    const stripRef = React.useRef<HTMLDivElement>(null);
    const n = slides.length;

    const pick = (i: number) =>
      setSel((s) => {
        if (i !== s) onIndexChange?.(i);
        return i;
      });
    const step = (d: number) => {
      const el = stripRef.current;
      if (el) el.scrollBy?.({ left: d * 168, behavior: reduce ? "auto" : "smooth" });
    };
    const cur = n > 0 ? slides[Math.min(sel, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Film roll gallery"}
        {...props}
      >
        <div className="rounded-md border border-border bg-foreground py-2 shadow-sm">
          <Sprockets />
          <div className="relative my-2">
            <div ref={stripRef} className={cn("flex snap-x snap-mandatory gap-2 overflow-x-auto px-3", noScrollBar)}>
              {slides.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  aria-label={`Enlarge ${p.title ?? p.alt}`}
                  aria-pressed={i === sel}
                  onClick={() => pick(i)}
                  className={cn(
                    "shrink-0 snap-center overflow-hidden rounded-[3px] border transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    i === sel ? "border-background ring-2 ring-primary" : "border-background/25 opacity-75 hover:opacity-100"
                  )}
                >
                  <img src={p.src} alt={p.alt} draggable={false} className="h-24 w-40 object-cover" />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Scroll back"
              onClick={() => step(-1)}
              className="absolute left-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ChevronLeftIcon size={14} />
            </button>
            <button
              type="button"
              aria-label="Scroll forward"
              onClick={() => step(1)}
              className="absolute right-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ChevronRightIcon size={14} />
            </button>
          </div>
          <Sprockets />
        </div>
        {cur ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={cur.src}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
              className="m-0 mt-3 overflow-hidden rounded-md border border-border bg-card shadow-sm"
              aria-live="polite"
            >
              <img src={cur.src} alt={cur.alt} draggable={false} className="aspect-[3/2] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="min-w-0 truncate text-xs font-semibold text-foreground">{cur.title ?? cur.alt}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
                  Frame {pad2(Math.min(sel, n - 1) + 1)} / {pad2(n)}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        ) : null}
      </section>
    );
  }
);
FilmRollGallery.displayName = "FilmRollGallery";

export { FilmRollGallery };
