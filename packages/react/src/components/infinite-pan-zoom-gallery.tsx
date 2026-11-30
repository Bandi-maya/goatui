"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { clamp, ZoomIcon, type CarouselSlide } from "./carousel-shared";

export interface InfinitePanZoomGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Photos scattered across the canvas. */
  slides: readonly CarouselSlide[];
  /** Zoom bounds. */
  minScale?: number;
  maxScale?: number;
  /** Helper line under the canvas; empty string hides it. */
  hint?: string;
}

/** Scattered photos on a pannable, zoomable canvas. */
const InfinitePanZoomGallery = React.forwardRef<HTMLElement, InfinitePanZoomGalleryProps>(
  ({ slides, minScale = 0.6, maxScale = 1.6, hint = "Drag to pan, scroll or use the buttons to zoom.", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [scale, setScale] = React.useState(1);
    const zoom = (d: number) => setScale((s) => clamp(Math.round((s + d) * 100) / 100, minScale, maxScale));

    const spots = slides.map((ph, i) => ({
      slide: ph,
      x: (i % 3) * 240 + 130 + ((i * 53) % 60),
      y: Math.floor(i / 3) * 210 + 90 + ((i * 31) % 50),
    }));

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-3xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Pan and zoom gallery"}
        {...props}
      >
        <div
          className="relative h-80 overflow-hidden rounded-md border border-border bg-muted/30"
          onWheel={(e) => zoom(e.deltaY > 0 ? -0.08 : 0.08)}
        >
          <div className="absolute left-1/2 top-1/2 h-0 w-0">
            <motion.div
              drag={reduce ? false : true}
              dragMomentum={!reduce}
              dragTransition={{ power: 0.35, timeConstant: 180 }}
              style={{ scale, marginLeft: -460, marginTop: -410 }}
              className="relative h-[820px] w-[920px] cursor-grab active:cursor-grabbing"
            >
              {spots.map((s, i) => (
                <figure
                  key={i}
                  className="absolute m-0 w-40 overflow-hidden rounded-md border border-border bg-card shadow-sm"
                  style={{ left: s.x, top: s.y }}
                >
                  <img src={s.slide.src} alt="" className="h-24 w-full object-cover" draggable={false} />
                  <figcaption className="px-2.5 py-1.5 text-[11px] font-semibold text-foreground">
                    {s.slide.title ?? s.slide.alt}
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => zoom(-0.15)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-sm font-bold text-foreground shadow-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              -
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => zoom(0.15)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ZoomIcon />
            </button>
          </div>
        </div>
        {hint ? <p className="mt-2 text-center text-[11px] text-muted-foreground">{hint}</p> : null}
      </section>
    );
  }
);
InfinitePanZoomGallery.displayName = "InfinitePanZoomGallery";

export { InfinitePanZoomGallery };
