"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, noScrollBar, type CarouselSlide } from "./carousel-shared";

export interface SnapStoryGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Full-bleed story frames; tag renders as the small meta line. */
  slides: readonly CarouselSlide[];
  /** Called when the visible frame changes. */
  onIndexChange?: (index: number) => void;
}

/** Vertical snap-scroll of full-bleed photos with big captions and a progress rail. */
const SnapStoryGallery = React.forwardRef<HTMLElement, SnapStoryGalleryProps>(
  ({ slides, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const scRef = React.useRef<HTMLDivElement>(null);
    const [idx, setIdx] = React.useState(0);
    const n = slides.length;

    const onScroll = () => {
      const el = scRef.current;
      if (!el || n === 0) return;
      const i = clamp(Math.round(el.scrollTop / (el.clientHeight || 1)), 0, n - 1);
      setIdx((a) => {
        if (i !== a) onIndexChange?.(i);
        return i;
      });
    };
    const jump = (i: number) => {
      const el = scRef.current;
      if (el) el.scrollTo?.({ top: i * el.clientHeight, behavior: reduce ? "auto" : "smooth" });
    };

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Photo story"}
        {...props}
      >
        <div className="relative">
          <div
            ref={scRef}
            onScroll={onScroll}
            className={cn("h-96 snap-y snap-mandatory overflow-y-auto rounded-md border border-border shadow-sm", noScrollBar)}
          >
            {slides.map((p) => (
              <figure key={p.src} className="relative m-0 h-96 snap-start">
                <img src={p.src} alt={p.alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-14 bg-black/32">
                  <span className="block text-sm font-bold text-white">{p.title ?? p.alt}</span>
                  {p.tag ? (
                    <span className="mt-0.5 block text-[10px] uppercase tracking-wide text-white/70">{p.tag}</span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="absolute right-2.5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-1.5">
            {slides.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Go to ${p.title ?? p.alt}`}
                aria-current={i === idx}
                onClick={() => jump(i)}
                className={cn(
                  "w-1.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  i === idx ? "h-5 bg-white" : "h-1.5 bg-white/50 hover:bg-white/80"
                )}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }
);
SnapStoryGallery.displayName = "SnapStoryGallery";

export { SnapStoryGallery };
