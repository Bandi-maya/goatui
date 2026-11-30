"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  ChevronLeftIcon,
  ChevronRightIcon,
  noScrollBar,
  pad2,
  type CarouselSlide,
} from "./carousel-shared";

export interface ScrollStripGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos in the snap strip. */
  slides: readonly CarouselSlide[];
}

/** Snap strip with a progress bar and chevrons. */
const ScrollStripGallery = React.forwardRef<HTMLElement, ScrollStripGalleryProps>(
  ({ slides, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const track = React.useRef<HTMLDivElement>(null);
    const [progress, setProgress] = React.useState(0);

    const onScroll = () => {
      const el = track.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    const nudge = (d: number) => {
      const el = track.current;
      if (!el) return;
      if (typeof el.scrollBy === "function") el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
      else el.scrollLeft += d * el.clientWidth * 0.7;
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Scroll strip gallery"}
        {...props}
      >
        <div ref={track} onScroll={onScroll} className={cn("flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-md", noScrollBar)}>
          {slides.map((p, i) => (
            <figure
              key={i}
              className="relative m-0 aspect-[4/3] w-[72%] shrink-0 snap-center overflow-hidden rounded-md border border-border bg-muted sm:w-[44%]"
            >
              <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover" draggable={false} />
              <figcaption className="absolute left-2 top-2 rounded-md bg-background/85 px-2 py-0.5 text-[11px] font-bold text-foreground backdrop-blur-sm">
                {p.title ?? p.alt}
              </figcaption>
              <span className="absolute right-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur-sm">
                {pad2(i + 1)}
              </span>
            </figure>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <CircleBtn onClick={() => nudge(-1)} label="Scroll back" className="h-8 w-8">
            <ChevronLeftIcon size={15} strokeWidth={2} />
          </CircleBtn>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <CircleBtn onClick={() => nudge(1)} label="Scroll forward" className="h-8 w-8">
            <ChevronRightIcon size={15} strokeWidth={2} />
          </CircleBtn>
        </div>
      </section>
    );
  }
);
ScrollStripGallery.displayName = "ScrollStripGallery";

export { ScrollStripGallery };
