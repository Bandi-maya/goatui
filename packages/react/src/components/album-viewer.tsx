"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { noScrollBar, type CarouselSlide } from "./carousel-shared";

export interface AlbumViewerProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos; the list picks what the large pane shows. */
  slides: readonly CarouselSlide[];
  /** Called when the visible photo changes. */
  onIndexChange?: (index: number) => void;
}

/** List of photos beside a large reading pane. */
const AlbumViewer = React.forwardRef<HTMLElement, AlbumViewerProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const [index, setIndex] = React.useState(0);
    const reduce = useReducedMotion();
    const cur = slides.length > 0 ? slides[Math.min(index, slides.length - 1)] : undefined;

    const pick = (i: number) => {
      setIndex(i);
      if (i !== index) onIndexChange?.(i);
    };

    return (
      <section
        ref={ref}
        className={cn("grid w-full max-w-3xl select-none gap-3 sm:grid-cols-[1fr_220px]", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Album viewer"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
          {cur ? (
            <AnimatePresence mode="wait">
              <motion.img
                key={cur.src}
                src={cur.src}
                alt={cur.alt}
                draggable={false}
                initial={{ opacity: 0, scale: reduce ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35 }}
                className="aspect-[16/10] w-full object-cover"
              />
            </AnimatePresence>
          ) : null}
          {cur?.title ? (
            <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white">
              {cur.title}
            </span>
          ) : null}
        </div>
        <div
          className={cn(
            "flex gap-2 overflow-x-auto sm:max-h-[380px] sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto sm:pr-1",
            noScrollBar
          )}
        >
          {slides.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              aria-current={i === index}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-md border p-1.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-full",
                i === index ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted"
              )}
            >
              <img src={p.src} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate text-xs font-semibold text-foreground">{p.title ?? p.alt}</span>
                {p.tag ? <span className="block text-[10px] text-muted-foreground">{p.tag}</span> : null}
              </span>
            </button>
          ))}
        </div>
      </section>
    );
  }
);
AlbumViewer.displayName = "AlbumViewer";

export { AlbumViewer };
