"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import type { CarouselSlide } from "./carousel-shared";

export interface TriptychGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Panels; the hovered or focused one expands. */
  slides: readonly CarouselSlide[];
  /** flex-grow of the active panel. */
  grow?: number;
  /** Helper line under the panels; empty string hides it. */
  hint?: string;
}

/** Full-bleed panels; hover or focus gives one the floor. */
const TriptychGallery = React.forwardRef<HTMLElement, TriptychGalleryProps>(
  ({ slides, grow = 2.4, hint = "Hover or focus a panel to give it the floor.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState<number | null>(null);

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Triptych gallery"}
        {...props}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          {slides.map((ph, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              aria-label={ph.title ?? ph.alt}
              className="relative min-h-40 overflow-hidden rounded-md border border-border shadow-sm outline-none transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-ring sm:h-72"
              style={{
                flexGrow: active === i ? grow : 1,
                flexBasis: 0,
                transitionProperty: reduce ? "none" : "flex-grow",
              }}
            >
              <img src={ph.src} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between px-3 pb-2 pt-8 text-left bg-black/30">
                <span className="text-xs font-bold text-white">{ph.title ?? ph.alt}</span>
                {ph.tag ? <span className="text-[10px] uppercase tracking-wide text-white/80">{ph.tag}</span> : null}
              </span>
            </button>
          ))}
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
TriptychGallery.displayName = "TriptychGallery";

export { TriptychGallery };
